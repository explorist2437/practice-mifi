"""Start the classroom demo with the local graph even if a model key is configured."""
from backend.app import create_app
from backend.config import Settings, ROOT

if __name__ == "__main__":
    create_app(ROOT / "demo.db", Settings("", "", "")).run(host="127.0.0.1", port=3000, threaded=True)
