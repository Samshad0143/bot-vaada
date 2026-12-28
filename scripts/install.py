#!/usr/bin/env python3
"""Install the BotVaada agent skill into a coding agent's skills dir.

Python standard library only. Local file copy; no network, no accounts.
The web tool (index.html) is the primary surface; this skill is the second.

  Agent     Project scope                       Personal scope
  claude    <target>/.claude/skills/bot-vaada/     ~/.claude/skills/bot-vaada/
  codex     <target>/.agents/skills/bot-vaada/     ~/.agents/skills/bot-vaada/
  cursor    <target>/.cursor/skills/bot-vaada/     ~/.cursor/skills/bot-vaada/
  gemini    <target>/.gemini/skills/bot-vaada/     ~/.gemini/skills/bot-vaada/
  opencode  <target>/.opencode/skills/bot-vaada/   ~/.config/opencode/skills/bot-vaada/

Usage:
  python3 scripts/install.py --agent claude [--personal] [--target DIR] [--dry-run]
"""
import argparse
import pathlib
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKILL_SRC = ROOT / "skill" / "bot-vaada"
NAME = "bot-vaada"

PROJECT_DIRS = {
    "claude": ".claude/skills",
    "codex": ".agents/skills",
    "cursor": ".cursor/skills",
    "gemini": ".gemini/skills",
    "opencode": ".opencode/skills",
}
PERSONAL_DIRS = {
    "claude": "~/.claude/skills",
    "codex": "~/.agents/skills",
    "cursor": "~/.cursor/skills",
    "gemini": "~/.gemini/skills",
    "opencode": "~/.config/opencode/skills",
}


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--agent", required=True, choices=sorted(PROJECT_DIRS))
    ap.add_argument("--personal", action="store_true",
                    help="install into the personal skills dir instead of the project")
    ap.add_argument("--target", default=".",
                    help="project directory for project-scope install (default: cwd)")
    ap.add_argument("--dry-run", action="store_true", help="print paths, copy nothing")
    args = ap.parse_args()

    if not (SKILL_SRC / "SKILL.md").is_file():
        print(f"skill source not found: {SKILL_SRC}", file=sys.stderr)
        return 1
    if args.personal:
        dest = pathlib.Path(PERSONAL_DIRS[args.agent]).expanduser() / NAME
    else:
        dest = pathlib.Path(args.target).expanduser().resolve() / PROJECT_DIRS[args.agent] / NAME

    print(f"{'would install' if args.dry_run else 'installing'} {NAME} for {args.agent}")
    print(f"  from: {SKILL_SRC}")
    print(f"  to:   {dest}")
    if args.dry_run:
        return 0
    if dest.exists():
        shutil.rmtree(dest)
    shutil.copytree(SKILL_SRC, dest)
    print("done. Ask your agent: \"Use bot-vaada to audit these bot replies against the approved price sheet.\"")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
