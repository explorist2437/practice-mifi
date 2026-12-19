from __future__ import annotations

import json
import threading
from datetime import date
from pathlib import Path
from typing import Any


DATABASE_DIR = Path(__file__).resolve().parent
SCHEDULES_FILE = DATABASE_DIR / "schedules.json"
_LOCK = threading.RLock()
VALID_PERIODS = {"Day", "Week", "Month"}
VALID_PRIORITIES = {"low", "medium", "high"}
VALID_STATUSES = {"pending", "in_progress", "completed"}
VALID_EVENT_TYPES = {"event", "task"}
BASE_COLOR_PALETTE = [
    {"name": "Лавандовый", "value": "#A78BFA"},
    {"name": "Голубой", "value": "#38BDF8"},
    {"name": "Бирюзовый", "value": "#2DD4BF"},
    {"name": "Мятный", "value": "#4ADE80"},
    {"name": "Жёлтый", "value": "#FACC15"},
    {"name": "Оранжевый", "value": "#FB923C"},
    {"name": "Коралловый", "value": "#FB7185"},
    {"name": "Розовый", "value": "#F472B6"},
]
ALLOWED_COLORS = {item["value"].lower() for item in BASE_COLOR_PALETTE}
DEFAULT_EVENT_COLOR = "#38BDF8"
DEFAULT_DEADLINE_COLOR = "#F472B6"
LEGACY_COLOR_MAP = {
    "#55A7CF": DEFAULT_EVENT_COLOR,
    "#5875C7": "#38BDF8",
    "#8B6BC8": "#A78BFA",
    "#D46FA5": DEFAULT_DEADLINE_COLOR,
    "#E35D6A": "#FB7185",
    "#E99546": "#FB923C",
    "#D8B84D": "#FACC15",
    "#62A96B": "#4ADE80",
    "#4FCDB8": "#2DD4BF",
    "#4DF6D2": "#2DD4BF",
    "#5B8DEF": "#38BDF8",
    "#9273F5": "#A78BFA",
    "#E879C4": DEFAULT_DEADLINE_COLOR,
    "#FF4FD8": DEFAULT_DEADLINE_COLOR,
    "#E76A6A": "#FB7185",
    "#E9A15A": "#FB923C",
    "#D6B94D": "#FACC15",
    "#A3E635": "#4ADE80",
    "#72B77A": "#4ADE80",
}


def _next_palette_color(items: list[dict[str, Any]]) -> str:
    """Выбирает наименее использованный цвет; новые записи не становятся все голубыми."""
    palette = [item["value"] for item in BASE_COLOR_PALETTE]
    counts = {color: 0 for color in palette}
    for item in items:
        value = str(item.get("color", "")).upper()
        if value in counts:
            counts[value] += 1
    minimum = min(counts.values())
    start = len(items) % len(palette)
    for offset in range(len(palette)):
        candidate = palette[(start + offset) % len(palette)]
        if counts[candidate] == minimum:
            return candidate
    return palette[0]


# ---------------------------------------------------------------------
# Общие функции хранения
# ---------------------------------------------------------------------

def _ensure_data_file_unlocked() -> None:
    DATABASE_DIR.mkdir(parents=True, exist_ok=True)
    if not SCHEDULES_FILE.exists():
        SCHEDULES_FILE.write_text("[]\n", encoding="utf-8")


def _save_unlocked(schedules: list[dict[str, Any]]) -> None:
    _ensure_data_file_unlocked()
    temporary_file = SCHEDULES_FILE.with_suffix(".json.tmp")
    content = json.dumps(schedules, ensure_ascii=False, indent=2) + "\n"
    temporary_file.write_text(content, encoding="utf-8")
    temporary_file.replace(SCHEDULES_FILE)


def _load_unlocked() -> list[dict[str, Any]]:
    """Загружает расписания и мягко обновляет старые события до нового формата."""
    _ensure_data_file_unlocked()

    try:
        schedules = json.loads(SCHEDULES_FILE.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise RuntimeError("Файл schedules.json содержит некорректный JSON.") from exc

    if not isinstance(schedules, list) or any(not isinstance(s, dict) for s in schedules):
        raise RuntimeError("В schedules.json должен находиться список расписаний.")

    changed = False
    for schedule in schedules:
        if "pinned" not in schedule or not isinstance(schedule.get("pinned"), bool):
            schedule["pinned"] = False
            changed = True
        events = schedule.get("events")
        if events is None:
            schedule["events"] = []
            events = schedule["events"]
            changed = True
        if not isinstance(events, list):
            raise RuntimeError("Поле events каждого расписания должно быть списком.")

        used_ids: set[int] = set()
        for event in events:
            if not isinstance(event, dict):
                raise RuntimeError("Каждый элемент events должен быть объектом.")

            event_type = event.get("type")
            if event_type not in VALID_EVENT_TYPES:
                event["type"] = "event"
                event_type = "event"
                changed = True

            # Дополняем старые задачи полями, которые появились в новой версии.
            if event_type == "task":
                task_defaults = {
                    "description": "",
                    "deadline": None,
                    "priority": "medium",
                    "status": "pending",
                }
                for field, default in task_defaults.items():
                    if field not in event:
                        event[field] = default
                        changed = True

                # Задача может иметь интервал целиком, только начало, только конец
                # или не иметь назначенного времени вообще. Последние варианты
                # отображаются квадратным маркером на таймлайне.

            try:
                event_id = int(event.get("id"))
            except (TypeError, ValueError):
                event_id = 0

            if event_id <= 0 or event_id in used_ids:
                event_id = max(used_ids, default=0) + 1
                while event_id in used_ids:
                    event_id += 1
                event["id"] = event_id
                changed = True
            elif event.get("id") != event_id:
                event["id"] = event_id
                changed = True

            if event.get("type") == "task":
                default_color = DEFAULT_DEADLINE_COLOR
            else:
                default_color = DEFAULT_EVENT_COLOR
            current_color = event.get("color")
            migrated_color = LEGACY_COLOR_MAP.get(
                str(current_color).upper(),
                str(current_color).upper() if isinstance(current_color, str) else default_color,
            )
            if migrated_color.lower() not in ALLOWED_COLORS:
                migrated_color = default_color
            if current_color != migrated_color:
                event["color"] = migrated_color
                changed = True

            used_ids.add(event_id)

    if changed:
        _save_unlocked(schedules)

    return schedules


def _normalise_id(value: Any, field_name: str = "ID") -> int:
    if isinstance(value, bool) or (isinstance(value, float) and not value.is_integer()):
        raise ValueError(f"{field_name} должен быть целым числом.")
    try:
        result = int(value)
    except (TypeError, ValueError, OverflowError) as exc:
        raise ValueError(f"{field_name} должен быть целым числом.") from exc
    if result <= 0:
        raise ValueError(f"{field_name} должен быть положительным числом.")
    return result


def _find_schedule(schedules: list[dict[str, Any]], schedule_id: Any) -> dict[str, Any]:
    wanted_id = _normalise_id(schedule_id, "ID расписания")
    for schedule in schedules:
        try:
            if int(schedule.get("id")) == wanted_id:
                return schedule
        except (TypeError, ValueError):
            continue
    raise ValueError(f"Расписание с ID {wanted_id} не найдено.")


def _find_event(
    schedule: dict[str, Any],
    event_id: Any,
    *,
    event_type: str | None = None,
) -> dict[str, Any]:
    wanted_id = _normalise_id(event_id, "ID события")
    for event in schedule.get("events", []):
        try:
            matches_id = int(event.get("id")) == wanted_id
        except (TypeError, ValueError):
            matches_id = False
        if matches_id and (event_type is None or event.get("type") == event_type):
            return event
    if event_type == "task":
        raise ValueError(f"Задача с ID {wanted_id} не найдена в этом расписании.")
    raise ValueError(f"Событие с ID {wanted_id} не найдено в этом расписании.")


def _next_event_id(events: list[dict[str, Any]]) -> int:
    ids = []
    for event in events:
        try:
            ids.append(int(event.get("id", 0)))
        except (TypeError, ValueError):
            continue
    return max(ids, default=0) + 1


def _validate_time_range(data: dict[str, Any], *, required: bool) -> tuple[int, int] | None:
    start_value = data.get("start_time_in_minutes")
    end_value = data.get("end_time_in_minutes")

    if start_value is None and end_value is None and not required:
        return None
    if start_value is None or end_value is None:
        raise ValueError(
            "Укажите и start_time_in_minutes, и end_time_in_minutes."
        )

    if any(
        isinstance(value, bool) or (isinstance(value, float) and not value.is_integer())
        for value in (start_value, end_value)
    ):
        raise ValueError("Время должно быть указано в минутах целыми числами.")
    try:
        start = int(start_value)
        end = int(end_value)
    except (TypeError, ValueError, OverflowError) as exc:
        raise ValueError("Время должно быть указано в минутах целыми числами.") from exc

    if start < 0 or end <= start:
        raise ValueError("Время события указано некорректно.")
    if start // 1440 != (end - 1) // 1440:
        raise ValueError("Событие или задача не могут пересекать полночь.")
    return start, end


def _validate_optional_time_fields(
    data: dict[str, Any],
    schedule: dict[str, Any],
) -> dict[str, int]:
    """Проверяет время элемента: обе границы, одна граница или ни одной."""
    start_value = data.get("start_time_in_minutes")
    end_value = data.get("end_time_in_minutes")

    if start_value is not None and end_value is not None:
        time_range = _validate_time_range(data, required=True)
        assert time_range is not None
        _validate_range_in_schedule(time_range, schedule)
        return {
            "start_time_in_minutes": time_range[0],
            "end_time_in_minutes": time_range[1],
        }

    period_limit = {
        "Day": 1440,
        "Week": 7 * 1440,
        "Month": 28 * 1440,
    }.get(schedule.get("period", "Week"))
    result: dict[str, int] = {}

    for field, value in (
        ("start_time_in_minutes", start_value),
        ("end_time_in_minutes", end_value),
    ):
        if value is None:
            continue
        if isinstance(value, bool) or (isinstance(value, float) and not value.is_integer()):
            raise ValueError("Время должно быть указано в минутах целыми числами.")
        try:
            minute = int(value)
        except (TypeError, ValueError, OverflowError) as exc:
            raise ValueError("Время должно быть указано в минутах целыми числами.") from exc

        upper_bound = period_limit if field == "end_time_in_minutes" else (period_limit - 1 if period_limit else None)
        if minute < 0 or (upper_bound is not None and minute > upper_bound):
            raise ValueError("Время выходит за пределы выбранного расписания.")
        result[field] = minute

    return result


def _validate_task_day_index(value: Any, schedule: dict[str, Any]) -> int | None:
    if value is None:
        return None
    if isinstance(value, bool) or (isinstance(value, float) and not value.is_integer()):
        raise ValueError("day_index должен быть целым числом.")
    try:
        day_index = int(value)
    except (TypeError, ValueError, OverflowError) as exc:
        raise ValueError("day_index должен быть целым числом.") from exc
    day_count = {"Day": 1, "Week": 7, "Month": 28}.get(schedule.get("period", "Week"), 7)
    if not 0 <= day_index < day_count:
        raise ValueError("day_index выходит за пределы выбранного расписания.")
    return day_index

def _validate_range_in_schedule(time_range: tuple[int, int] | None, schedule: dict[str, Any]) -> None:
    if time_range is None:
        return
    period_minutes = {"Day": 1440, "Week": 7 * 1440, "Month": 28 * 1440}.get(
        schedule.get("period", "Week")
    )
    if period_minutes is not None and time_range[1] > period_minutes:
        raise ValueError("Время выходит за пределы выбранного расписания.")


def _is_valid_color(value: Any) -> bool:
    return isinstance(value, str) and value.lower() in ALLOWED_COLORS


def _validate_color(value: Any, default: str) -> str:
    if value is None or value == "":
        return default
    if not _is_valid_color(value):
        raise ValueError("Выберите цвет из доступной неоновой палитры.")
    return value.upper()


# ---------------------------------------------------------------------
# Расписания
# ---------------------------------------------------------------------

def ensure_data_file() -> None:
    with _LOCK:
        _ensure_data_file_unlocked()


def load_schedules() -> list[dict[str, Any]]:
    with _LOCK:
        return _load_unlocked()


def save_schedules(schedules: list[dict[str, Any]]) -> None:
    if not isinstance(schedules, list):
        raise ValueError("Расписания должны передаваться в виде списка.")
    with _LOCK:
        # После сохранения следующий load добавит type и id для старых событий.
        _save_unlocked(schedules)


def get_all_schedules() -> list[dict[str, Any]]:
    return load_schedules()


def get_schedule(schedule_id: int) -> dict[str, Any]:
    with _LOCK:
        schedules = _load_unlocked()
        return _find_schedule(schedules, schedule_id)


def suggest_next_color(schedule_id: int, after_color: str | None = None) -> str:
    """Returns a balanced palette color for the next manually created item."""
    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        items = list(schedule.get("events", []))
        if after_color and _is_valid_color(after_color):
            items.append({"color": after_color})
        return _next_palette_color(items)


def restore_schedule_events(
    schedule_id: int,
    before_events: list[dict[str, Any]],
    expected_current_events: list[dict[str, Any]],
) -> dict[str, Any]:
    """Восстанавливает список записей, только если он не менялся после снимка."""
    if not isinstance(before_events, list) or not isinstance(expected_current_events, list):
        raise ValueError("Некорректный снимок расписания для отмены.")

    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        current_events = schedule.get("events", [])
        if current_events != expected_current_events:
            raise ValueError(
                "Расписание уже изменилось после последнего действия секретаря. "
                "Отмена не выполнена, чтобы не затронуть новые изменения."
            )
        schedule["events"] = json.loads(json.dumps(before_events, ensure_ascii=False))
        _save_unlocked(schedules)
        return schedule


def create_schedule(name: str, period: str = "Week") -> dict[str, Any]:
    name = str(name or "").strip()
    if not name:
        raise ValueError("Название расписания не может быть пустым.")
    if period not in VALID_PERIODS:
        raise ValueError("Период должен быть Day, Week или Month.")

    with _LOCK:
        schedules = _load_unlocked()
        schedule_ids = []
        for item in schedules:
            try:
                schedule_ids.append(int(item.get("id", 0)))
            except (TypeError, ValueError):
                continue
        schedule = {
            "id": max(schedule_ids, default=0) + 1,
            "name": name,
            "period": period,
            "pinned": False,
            "events": [],
        }
        schedules.append(schedule)
        _save_unlocked(schedules)
        return schedule


def update_schedule(schedule_id: int, changes: dict[str, Any]) -> dict[str, Any]:
    allowed_fields = {"name", "pinned"}
    if not changes:
        raise ValueError("Не указаны изменения.")
    if set(changes) - allowed_fields:
        raise ValueError("Период расписания фиксируется при создании. Можно менять только name и pinned.")

    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)

        if "name" in changes:
            name = str(changes["name"] or "").strip()
            if not name:
                raise ValueError("Название расписания не может быть пустым.")
            schedule["name"] = name

        if "pinned" in changes:
            if not isinstance(changes["pinned"], bool):
                raise ValueError("pinned должен быть логическим значением.")
            schedule["pinned"] = changes["pinned"]

        _save_unlocked(schedules)
        return schedule


def toggle_schedule_pin(schedule_id: int) -> dict[str, Any]:
    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        schedule["pinned"] = not bool(schedule.get("pinned", False))
        _save_unlocked(schedules)
        return dict(schedule)


def delete_schedule(schedule_id: int) -> None:
    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        schedules.remove(schedule)
        _save_unlocked(schedules)


# ---------------------------------------------------------------------
# События расписаний (type = "event")
# ---------------------------------------------------------------------

def get_events(schedule_id: int) -> list[dict[str, Any]]:
    with _LOCK:
        schedule = _find_schedule(_load_unlocked(), schedule_id)

        return [
            dict(item)
            for item in schedule.get("events", [])
            if item.get("type", "event") == "event"
        ]


def get_schedule_items(
    schedule_id: int | None = None,
    item_type: str = "all",
) -> list[dict[str, Any]]:
    """Return tasks, events, or both, optionally from one schedule.

    Each returned item is a copy and includes its parent ``schedule_id``.
    The parent ID is not written into the JSON item itself.
    """
    if item_type not in {"task", "event", "all"}:
        raise ValueError("item_type должен быть task, event или all.")

    with _LOCK:
        schedules = _load_unlocked()
        if schedule_id is not None:
            schedules = [_find_schedule(schedules, schedule_id)]

        result: list[dict[str, Any]] = []
        for schedule in schedules:
            parent_id = schedule.get("id")
            for item in schedule.get("events", []):
                current_type = item.get("type", "event")
                if item_type != "all" and current_type != item_type:
                    continue
                result.append({**item, "schedule_id": parent_id})

        return result


def replace_recurring_events(
    schedule_id: int,
    title: str,
    events: list[dict[str, Any]],
    replace_titles: list[str] | None = None,
) -> tuple[list[dict[str, Any]], int]:
    """Атомарно заменяет повторяющиеся серии с указанными названиями."""
    clean_title = str(title or "").strip()
    if not clean_title:
        raise ValueError("Для замены серии укажите название события.")
    titles_to_replace = {clean_title.casefold()}
    for value in replace_titles or []:
        alias = str(value or "").strip()
        if alias:
            titles_to_replace.add(alias.casefold())
    if not isinstance(events, list) or not events:
        raise ValueError("Передайте хотя бы одно событие.")
    if any(not isinstance(item, dict) for item in events):
        raise ValueError("Каждое событие должно быть объектом.")

    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        existing = schedule.setdefault("events", [])
        retained = [
            item for item in existing
            if not (
                item.get("type", "event") == "event"
                and str(item.get("title", "")).strip().casefold() in titles_to_replace
                and "повторяется каждую неделю" in str(item.get("description", "")).casefold()
            )
        ]
        replaced_count = len(existing) - len(retained)
        pending: list[dict[str, Any]] = []
        batch_default_color = _next_palette_color(retained)

        for data in events:
            event_title = str(data.get("title", "") or "").strip()
            if not event_title:
                raise ValueError("У каждого события должно быть название.")
            time_range = _validate_time_range(data, required=True)
            assert time_range is not None
            _validate_range_in_schedule(time_range, schedule)
            day_index = _validate_task_day_index(data.get("day_index"), schedule)
            if day_index is None:
                raise ValueError("Для каждого события укажите день расписания.")
            start, end = time_range
            if start // 1440 != day_index or (end - 1) // 1440 != day_index:
                raise ValueError("Время события не соответствует выбранному дню.")

            pending.append({
                "id": _next_event_id([*retained, *pending]),
                "type": "event",
                "title": event_title,
                "description": str(data.get("description", "") or "").strip(),
                "color": _validate_color(data.get("color"), batch_default_color),
                "day_index": day_index,
                "start_time_in_minutes": start,
                "end_time_in_minutes": end,
            })

        schedule["events"] = [*retained, *pending]
        schedule["events"].sort(
            key=lambda item: (
                item.get("start_time_in_minutes") is None,
                item.get("start_time_in_minutes", 0) or 0,
            )
        )
        _save_unlocked(schedules)
        return [dict(item) for item in pending], replaced_count


def delete_all_events(schedule_id: int) -> int:
    """Удаляет все обычные события выбранного расписания, сохраняя дедлайны."""
    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        events = schedule.setdefault("events", [])
        retained = [item for item in events if item.get("type", "event") != "event"]
        deleted_count = len(events) - len(retained)
        if deleted_count:
            schedule["events"] = retained
            _save_unlocked(schedules)
        return deleted_count


def rebalance_events(
    schedule_id: int,
    *,
    max_events_per_day: int = 1,
    strategy: str = "balanced",
) -> dict[str, Any]:
    """Распределяет существующие события по дням без создания или удаления записей.

    Сохраняет ID, название, описание, цвет, длительность и время суток.
    Даты и время дедлайнов (type=task) не затрагиваются.
    """
    if isinstance(max_events_per_day, bool) or not isinstance(max_events_per_day, int):
        raise ValueError("Лимит событий на день должен быть целым числом.")
    if not 1 <= max_events_per_day <= 7:
        raise ValueError("Лимит событий на день должен быть от 1 до 7.")
    if strategy not in {"balanced", "fewest_moves"}:
        raise ValueError("Неизвестная стратегия распределения.")

    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        period = schedule.get("period", "Week")
        day_count = {"Day": 1, "Week": 7, "Month": 28}.get(period)
        if day_count is None:
            raise ValueError("Неизвестный период расписания.")

        items = schedule.setdefault("events", [])
        event_positions = [
            index for index, item in enumerate(items)
            if item.get("type", "event") == "event"
        ]
        if not event_positions:
            return {
                "success": True, "changed": False, "moved_count": 0,
                "total_events": 0, "max_events_per_day": max_events_per_day,
                "message": "В расписании пока нет событий для распределения.", "moves": [],
            }

        capacity = day_count * max_events_per_day
        if len(event_positions) > capacity:
            raise ValueError(
                f"Невозможно разместить {len(event_positions)} событий: "
                f"в периоде {day_count} дней при лимите {max_events_per_day} "
                f"на день доступно максимум {capacity} мест. Ничего не изменено."
            )

        buckets: dict[int, list[int]] = {day: [] for day in range(day_count)}
        for position in event_positions:
            item = items[position]
            raw_day = item.get("day_index")
            raw_start = item.get("start_time_in_minutes")
            if raw_day is None and raw_start is not None:
                try:
                    raw_day = int(raw_start) // 1440
                except (TypeError, ValueError, OverflowError):
                    raw_day = None
            if raw_day is None:
                raise ValueError(
                    f"У события «{item.get('title', 'Без названия')}» (ID {item.get('id')}) "
                    "не указан день. Ничего не изменено."
                )
            if isinstance(raw_day, bool):
                raise ValueError("В расписании найден некорректный индекс дня. Ничего не изменено.")
            try:
                day = int(raw_day)
            except (TypeError, ValueError, OverflowError) as exc:
                raise ValueError("В расписании найден некорректный индекс дня. Ничего не изменено.") from exc
            if day < 0 or day >= day_count:
                raise ValueError(
                    f"У события с ID {item.get('id')} некорректный день {day}. Ничего не изменено."
                )
            buckets[day].append(position)

        # Сначала сохраняем уже корректно размещённые записи; лишние перемещаем.
        overflow: list[int] = []
        for day in range(day_count):
            positions = buckets[day]
            positions.sort(key=lambda pos: (
                items[pos].get("start_time_in_minutes") is None,
                items[pos].get("start_time_in_minutes", 0) or 0,
                int(items[pos].get("id", 0) or 0),
            ))
            overflow.extend(positions[max_events_per_day:])
            buckets[day] = positions[:max_events_per_day]

        moves: list[dict[str, Any]] = []
        for position in overflow:
            occupied_days = [day for day, positions in buckets.items() if positions]
            candidates = [day for day, positions in buckets.items() if len(positions) < max_events_per_day]
            if not candidates:
                raise ValueError("Не удалось найти свободный день. Ничего не изменено.")

            def distance(left: int, right: int) -> int:
                direct = abs(left - right)
                return min(direct, day_count - direct)

            if strategy == "fewest_moves":
                target_day = min(candidates)
            else:
                def score(day: int) -> tuple[int, int, int]:
                    if not occupied_days:
                        return (day_count, day_count * day_count, -day)
                    distances = [distance(day, occupied) for occupied in occupied_days]
                    return (min(distances), sum(distances), -day)
                target_day = max(candidates, key=score)

            item = items[position]
            raw_old_day = item.get("day_index")
            if raw_old_day is None and item.get("start_time_in_minutes") is not None:
                raw_old_day = int(item["start_time_in_minutes"]) // 1440
            old_day = int(raw_old_day)

            raw_start = item.get("start_time_in_minutes")
            raw_end = item.get("end_time_in_minutes")
            updated = dict(item)
            updated["day_index"] = target_day
            if raw_start is not None:
                start = int(raw_start)
                local_start = start % 1440
                updated["start_time_in_minutes"] = target_day * 1440 + local_start
                if raw_end is not None:
                    duration = int(raw_end) - start
                    if duration <= 0 or duration > 1440 or local_start + duration > 1440:
                        raise ValueError(
                            f"У события «{item.get('title', 'Без названия')}» некорректная длительность. "
                            "Ничего не изменено."
                        )
                    updated["end_time_in_minutes"] = target_day * 1440 + local_start + duration
            elif raw_end is not None:
                raise ValueError(
                    f"У события «{item.get('title', 'Без названия')}» указано окончание без начала. "
                    "Ничего не изменено."
                )

            items[position] = updated
            buckets[target_day].append(position)
            moves.append({
                "id": updated.get("id"),
                "title": updated.get("title", "Без названия"),
                "from_day": old_day,
                "to_day": target_day,
                "start_time_in_minutes": updated.get("start_time_in_minutes"),
                "end_time_in_minutes": updated.get("end_time_in_minutes"),
                "color": updated.get("color"),
            })

        if moves:
            items.sort(key=lambda item: (
                item.get("start_time_in_minutes") is None,
                item.get("start_time_in_minutes", 0) or 0,
                int(item.get("id", 0) or 0),
            ))
            _save_unlocked(schedules)

        return {
            "success": True,
            "changed": bool(moves),
            "moved_count": len(moves),
            "total_events": len(event_positions),
            "max_events_per_day": max_events_per_day,
            "period": period,
            "moves": moves,
            "message": (
                f"Переместил {len(moves)} {('событие' if len(moves) == 1 else 'события' if 2 <= len(moves) <= 4 else 'событий')}. "
                f"Теперь в каждом дне не больше {max_events_per_day} "
                f"{('события' if max_events_per_day == 1 else 'событий')}."
                if moves else
                f"Расписание уже соответствует ограничению: не больше {max_events_per_day} "
                f"{('события' if max_events_per_day == 1 else 'событий')} на день."
            ),
        }


def add_event(schedule_id: int, event: dict[str, Any]) -> dict[str, Any]:
    """Добавляет обычное событие; начало и конец необязательны."""
    title = str(event.get("title", "") or "").strip()
    if not title:
        raise ValueError("У события должно быть название.")

    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        time_fields = _validate_optional_time_fields(event, schedule)
        day_index = _validate_task_day_index(event.get("day_index"), schedule)

        new_event: dict[str, Any] = {
            "id": _next_event_id(schedule.setdefault("events", [])),
            "type": "event",
            "title": title,
            "description": str(event.get("description", "") or "").strip(),
            "color": _validate_color(event.get("color"), _next_palette_color(schedule.setdefault("events", []))),
        }
        new_event.update(time_fields)
        if day_index is not None:
            new_event["day_index"] = day_index

        schedule["events"].append(new_event)
        schedule["events"].sort(
            key=lambda item: (
                item.get("start_time_in_minutes") is None,
                item.get("start_time_in_minutes", 0) or 0,
            )
        )
        _save_unlocked(schedules)
        return dict(new_event)



def add_events(schedule_id: int, events: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Атомарно добавляет пакет событий в выбранное расписание."""
    if not isinstance(events, list) or not events:
        raise ValueError("Передайте хотя бы одно событие.")
    if any(not isinstance(item, dict) for item in events):
        raise ValueError("Каждое событие должно быть объектом.")

    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        existing = schedule.setdefault("events", [])
        pending: list[dict[str, Any]] = []
        batch_default_color = _next_palette_color(existing)

        for data in events:
            title = str(data.get("title", "") or "").strip()
            if not title:
                raise ValueError("У каждого события должно быть название.")
            time_range = _validate_time_range(data, required=True)
            assert time_range is not None
            _validate_range_in_schedule(time_range, schedule)
            day_index = _validate_task_day_index(data.get("day_index"), schedule)
            if day_index is None:
                raise ValueError("Для каждого события укажите день расписания.")
            start, end = time_range
            if start // 1440 != day_index or (end - 1) // 1440 != day_index:
                raise ValueError("Время события не соответствует выбранному дню.")

            new_event = {
                "id": _next_event_id([*existing, *pending]),
                "type": "event",
                "title": title,
                "description": str(data.get("description", "") or "").strip(),
                "color": _validate_color(data.get("color"), batch_default_color),
                "day_index": day_index,
                "start_time_in_minutes": start,
                "end_time_in_minutes": end,
            }
            pending.append(new_event)

        existing.extend(pending)
        existing.sort(
            key=lambda item: (
                item.get("start_time_in_minutes") is None,
                item.get("start_time_in_minutes", 0) or 0,
            )
        )
        _save_unlocked(schedules)
        return [dict(item) for item in pending]


def update_event(
    schedule_id: int,
    event_index: int,
    changes: dict[str, Any],
) -> dict[str, Any]:
    allowed_fields = {
        "title", "description", "start_time_in_minutes", "end_time_in_minutes",
        "day_index", "color",
    }
    if not changes or set(changes) - allowed_fields:
        raise ValueError("Укажите допустимые поля для изменения события.")

    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        events = schedule.setdefault("events", [])
        event_positions = [
            index for index, item in enumerate(events)
            if item.get("type", "event") == "event"
        ]
        if not isinstance(event_index, int) or not 0 <= event_index < len(event_positions):
            raise ValueError("Событие с таким индексом не найдено.")
        storage_index = event_positions[event_index]

        updated = {**events[storage_index], **changes}
        updated["title"] = str(updated.get("title", "") or "").strip()
        updated["description"] = str(updated.get("description", "") or "").strip()
        updated["color"] = _validate_color(updated.get("color"), DEFAULT_EVENT_COLOR)
        if not updated["title"]:
            raise ValueError("У события должно быть название.")

        time_fields = _validate_optional_time_fields(updated, schedule)
        updated.pop("start_time_in_minutes", None)
        updated.pop("end_time_in_minutes", None)
        updated.update(time_fields)
        if "day_index" in changes and changes["day_index"] is None:
            updated.pop("day_index", None)
        else:
            day_index = _validate_task_day_index(updated.get("day_index"), schedule)
            if day_index is None:
                updated.pop("day_index", None)
            else:
                updated["day_index"] = day_index

        updated["type"] = "event"
        events[storage_index] = updated
        events.sort(
            key=lambda item: (
                item.get("start_time_in_minutes") is None,
                item.get("start_time_in_minutes", 0) or 0,
            )
        )
        _save_unlocked(schedules)
        return dict(updated)



def delete_event(schedule_id: int, event_index: int) -> None:
    """Удаляет обычное событие по индексу (для совместимости с прежним API)."""
    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        events = schedule.setdefault("events", [])
        event_positions = [
            index for index, item in enumerate(events)
            if item.get("type", "event") == "event"
        ]
        if not isinstance(event_index, int) or not 0 <= event_index < len(event_positions):
            raise ValueError("Событие с таким индексом не найдено.")
        events.pop(event_positions[event_index])
        _save_unlocked(schedules)


# ---------------------------------------------------------------------
# Задачи внутри расписания (type = "task")
# ---------------------------------------------------------------------

def get_all_tasks(schedule_id: int | None = None) -> list[dict[str, Any]]:
    """Возвращает задачи выбранного расписания или из всех расписаний, если ID не задан."""
    with _LOCK:
        schedules = _load_unlocked()
        if schedule_id is not None:
            schedules = [_find_schedule(schedules, schedule_id)]

        tasks: list[dict[str, Any]] = []
        for schedule in schedules:
            for item in schedule.get("events", []):
                if item.get("type") == "task":
                    # schedule_id добавляется только в возвращаемую копию, в JSON он не дублируется.
                    tasks.append({**item, "schedule_id": schedule.get("id")})
        return tasks


def get_task(schedule_id: int, task_id: int) -> dict[str, Any]:
    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        return dict(_find_event(schedule, task_id, event_type="task"))


def _validate_deadline(value: Any) -> str | None:
    """Проверяет дедлайн в формате ISO YYYY-MM-DD; пустое значение очищает дату."""
    if value is None or value == "":
        return None
    if not isinstance(value, str):
        raise ValueError("deadline должна быть датой в формате YYYY-MM-DD.")
    try:
        parsed = date.fromisoformat(value)
    except ValueError as exc:
        raise ValueError("deadline должна быть датой в формате YYYY-MM-DD.") from exc
    if parsed.isoformat() != value:
        raise ValueError("deadline должна быть датой в формате YYYY-MM-DD.")
    return value


def _validate_estimated_duration(value: Any) -> int | None:
    if value is None or value == "":
        return None
    if isinstance(value, bool) or (isinstance(value, float) and not value.is_integer()):
        raise ValueError("estimated_duration_minutes должна быть целым числом от 1 до 1440.")
    try:
        duration = int(value)
    except (TypeError, ValueError, OverflowError) as exc:
        raise ValueError("estimated_duration_minutes должна быть целым числом от 1 до 1440.") from exc
    if not 1 <= duration <= 1440:
        raise ValueError("estimated_duration_minutes должна быть целым числом от 1 до 1440.")
    return duration


def create_task(schedule_id: int, data: dict[str, Any]) -> dict[str, Any]:
    title = str(data.get("title", "") or "").strip()
    if not title:
        raise ValueError("У задачи должно быть название.")

    priority = data.get("priority", "medium")
    if not isinstance(priority, str) or priority not in VALID_PRIORITIES:
        raise ValueError("Приоритет должен быть low, medium или high.")

    status = data.get("status", "pending")
    if not isinstance(status, str) or status not in VALID_STATUSES:
        raise ValueError("Статус должен быть pending, in_progress или completed.")
    deadline = _validate_deadline(data.get("deadline"))
    estimated_duration = _validate_estimated_duration(data.get("estimated_duration_minutes"))

    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        time_fields = _validate_optional_time_fields(data, schedule)
        day_index = _validate_task_day_index(data.get("day_index"), schedule)
        events = schedule.setdefault("events", [])
        task: dict[str, Any] = {
            "id": _next_event_id(events),
            "type": "task",
            "title": title,
            "description": str(data.get("description", "") or "").strip(),
            "deadline": deadline,
            "priority": priority,
            "status": status,
            "color": _validate_color(data.get("color"), _next_palette_color(events)),
        }
        if estimated_duration is not None:
            task["estimated_duration_minutes"] = estimated_duration
        task.update(time_fields)
        if day_index is not None:
            task["day_index"] = day_index
        events.append(task)
        _save_unlocked(schedules)
        return dict(task)


def update_task(
    schedule_id: int,
    task_id: int,
    changes: dict[str, Any],
) -> dict[str, Any]:
    allowed_fields = {
        "title", "description", "deadline", "priority", "status",
        "start_time_in_minutes", "end_time_in_minutes", "day_index", "estimated_duration_minutes", "color",
    }
    if not changes:
        raise ValueError("Не указаны изменения.")
    if set(changes) - allowed_fields:
        raise ValueError("Переданы недопустимые поля задачи.")

    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        task = _find_event(schedule, task_id, event_type="task")
        updated = {**task, **changes}

        if "title" in changes:
            updated["title"] = str(changes["title"] or "").strip()
        if not str(updated.get("title", "")).strip():
            raise ValueError("У задачи должно быть название.")
        if not isinstance(updated.get("priority", "medium"), str) or updated.get("priority", "medium") not in VALID_PRIORITIES:
            raise ValueError("Приоритет должен быть low, medium или high.")
        if not isinstance(updated.get("status", "pending"), str) or updated.get("status", "pending") not in VALID_STATUSES:
            raise ValueError("Статус должен быть pending, in_progress или completed.")
        if "deadline" in changes:
            updated["deadline"] = _validate_deadline(changes["deadline"])
        if "estimated_duration_minutes" in changes:
            duration = _validate_estimated_duration(changes["estimated_duration_minutes"])
            if duration is None:
                updated.pop("estimated_duration_minutes", None)
            else:
                updated["estimated_duration_minutes"] = duration
        if "color" in changes:
            updated["color"] = _validate_color(changes["color"], DEFAULT_DEADLINE_COLOR)

        # Значение null сбрасывает одну границу; оставшаяся граница сохраняется.
        time_fields = _validate_optional_time_fields(updated, schedule)
        updated.pop("start_time_in_minutes", None)
        updated.pop("end_time_in_minutes", None)
        updated.update(time_fields)

        if "day_index" in changes and changes["day_index"] is None:
            updated.pop("day_index", None)
        else:
            day_index = _validate_task_day_index(updated.get("day_index"), schedule)
            if day_index is None:
                updated.pop("day_index", None)
            else:
                updated["day_index"] = day_index

        updated["type"] = "task"
        index = schedule["events"].index(task)
        schedule["events"][index] = updated
        _save_unlocked(schedules)
        return dict(updated)




def delete_task(schedule_id: int, task_id: int) -> None:
    """Удаляет задачу, не затрагивая обычные события расписания."""
    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        task = _find_event(schedule, task_id, event_type="task")
        schedule["events"].remove(task)
        _save_unlocked(schedules)


def update_item(schedule_id: int, item_id: int, changes: dict[str, Any]) -> dict[str, Any]:
    """Обновляет задачу или обычное событие по ID, не смешивая индексы типов."""
    if not isinstance(changes, dict) or not changes:
        raise ValueError("Не указаны изменения.")

    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        item = _find_event(schedule, item_id)
        item_type = item.get("type", "event")

        if item_type == "task":
            return update_task(schedule_id, item_id, changes)

        event_positions = [
            index for index, candidate in enumerate(schedule.get("events", []))
            if candidate.get("type", "event") == "event"
        ]
        event_index = next(
            (position for position, storage_index in enumerate(event_positions)
             if schedule["events"][storage_index] is item),
            None,
        )
        if event_index is None:
            raise ValueError(f"Событие с ID {item_id} не найдено в этом расписании.")
        return update_event(schedule_id, event_index, changes)


def delete_item(schedule_id: int, item_id: int) -> None:
    """Удаляет задачу или событие по его ID."""
    with _LOCK:
        schedules = _load_unlocked()
        schedule = _find_schedule(schedules, schedule_id)
        item = _find_event(schedule, item_id)
        if item.get("type", "event") == "task":
            delete_task(schedule_id, item_id)
            return

        event_positions = [
            index for index, candidate in enumerate(schedule.get("events", []))
            if candidate.get("type", "event") == "event"
        ]
        event_index = next(
            (position for position, storage_index in enumerate(event_positions)
             if schedule["events"][storage_index] is item),
            None,
        )
        if event_index is None:
            raise ValueError(f"Событие с ID {item_id} не найдено в этом расписании.")
        delete_event(schedule_id, event_index)
