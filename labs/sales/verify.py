"""Check each independent sales exercise using an empty SQLite database."""
import sqlite3
from pathlib import Path


def check(path):
    source = path.read_text(encoding="utf-8")
    expected = source.splitlines()[1].split(": ", 1)[1]
    db = sqlite3.connect(":memory:")
    try:
        db.execute("PRAGMA query_only = ON")
        rows = db.execute(source)
        actual = ";".join(",".join(map(str, row)) for row in rows)
    finally:
        db.close()
    if actual != expected:
        raise ValueError(f"{path.name} expected {expected!r}, received {actual!r}")


if __name__ == "__main__":
    files = sorted(Path(__file__).parent.glob("*.sql"))
    if not files:
        raise SystemExit("No SQL exercises found")
    for file in files:
        check(file)
    print(f"{len(files)} sales exercises passed")
