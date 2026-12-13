"""Checks that every source file ends with a line break."""
from pathlib import Path

for path in Path("src").rglob("*.ts"):
    if not path.read_text(encoding="utf-8").endswith("\n"):
        print(f"{path}: missing line break")
