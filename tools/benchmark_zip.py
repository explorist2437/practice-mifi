"""Build the portable benchmark using an allowlist. Run from the repository root."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "results/OxfordFox-benchmark.zip"
FILES = (
    "backend/*.py", "backend/agents/*.py", "evaluation/*.py", "evaluation/data/*.csv",
    "site/js/lessons.js", "tests/*.py", "pytest.ini", "results/README.md",
    "results/requirements.txt", "results/benchmark.py", "results/verify.py",
    "results/datasets.json", "results/team_measurement.json", "results/rules.json",
    "results/rules_*.csv", "results/comparison.csv", "results/quiz_profile.csv", "results/intervals.csv",
    "results/START_WINDOWS.cmd", "results/START.sh",
)


def build():
    with ZipFile(OUT, "w") as archive:
        for pattern in FILES:
            paths = sorted(ROOT.glob(pattern))
            if not paths:
                raise FileNotFoundError(pattern)
            for path in paths:
                name = path.relative_to(ROOT).as_posix()
                if path.name.startswith("START"):
                    name = path.name
                if path.is_symlink() or not path.is_file():
                    raise ValueError(f"Unexpected path {path}")
                content = path.read_bytes().replace(b"\r\n", b"\n")
                if path.suffix == ".cmd":
                    content = content.replace(b"\n", b"\r\n")
                entry = ZipInfo(f"OxfordFox-benchmark/{name}")
                entry.external_attr = (0o100755 if path.suffix == ".sh" else 0o100644) << 16
                archive.writestr(entry, content, compress_type=ZIP_DEFLATED)
    print(OUT)


if __name__ == "__main__":
    build()
