"""Run every code exercise of the Pitón course with real CPython.

For each code exercise:
  1. The reference solution + its checks/expect must PASS.
  2. The starter code (what the learner sees) must NOT pass, otherwise the
     exercise would be a no-op.

Usage: python tests/validate_course.py tests/.course.json
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

MARKER = "__TEST__"
TIMEOUT = 15


def normalize(text: str) -> str:
    text = (text or "").replace("\r\n", "\n")
    lines = [line.rstrip(" \t") for line in text.split("\n")]
    out = "\n".join(lines).lstrip("\n")
    return out.rstrip("\n")


def build_checks(checks: list) -> str:
    lines = [
        "import json as __json",
        "import ast as __ast",
        "__fail = []",
        "def __run_check(__src):",
        "    __tree = __ast.parse(__src, mode='exec')",
        "    if not __tree.body:",
        "        return False",
        "    __last = __tree.body[-1]",
        "    if isinstance(__last, __ast.Expr):",
        "        __tree.body[-1] = __ast.Assign(targets=[__ast.Name(id='__result', ctx=__ast.Store())], value=__last.value)",
        "    __ast.fix_missing_locations(__tree)",
        "    __ns = dict(globals())",
        "    __ns['__result'] = False",
        "    exec(compile(__tree, '<check>', 'exec'), __ns)",
        "    return bool(__ns.get('__result', True))",
    ]
    for expr, msg in checks:
        lines.append("try:")
        lines.append(f"    if not __run_check({expr!r}):")
        lines.append(f"        __fail.append({json.dumps(msg or 'No es correcto.')})")
        lines.append("except Exception as __err:")
        lines.append('    __fail.append("Error al comprobar: " + str(__err))')
    lines.append('print("__TEST__" + __json.dumps({"ok": len(__fail) == 0, "msg": " ".join(__fail)}))')
    return "\n".join(lines) + "\n"


def has_checks(tests: dict) -> bool:
    return isinstance(tests.get("checks"), list) and len(tests["checks"]) > 0


def evaluate(exercise: dict, code: str, tmpdir: Path) -> tuple[bool, str]:
    tests = exercise["tests"]
    expect = tests.get("expect") if isinstance(tests, dict) else None
    checks = tests.get("checks") if isinstance(tests, dict) and has_checks(tests) else None
    user_file = tmpdir / "user.py"
    user_file.write_text(code if code.endswith("\n") else code + "\n", encoding="utf-8")

    runner = (
        "import sys, io, json\n"
        f"user_file = {str(user_file)!r}\n"
        "src = open(user_file, encoding='utf-8').read()\n"
        "buf = io.StringIO()\n"
        "old = sys.stdout\n"
        "sys.stdout = buf\n"
        "ns = {'__name__': '__main__'}\n"
        "error = None\n"
        "try:\n"
        "    exec(compile(src, '<programa>', 'exec'), ns)\n"
        "except BaseException as e:\n"
        "    error = type(e).__name__ + ': ' + str(e)\n"
        "finally:\n"
        "    sys.stdout = old\n"
        "print('__OUT_BEGIN__')\n"
        "print(buf.getvalue(), end='')\n"
        "print('__OUT_END__')\n"
        "print('__ERR__' + json.dumps(error))\n"
    )
    if checks:
        runner += "ns['__stdout'] = buf.getvalue()\n"
        runner += "check_src = " + repr(build_checks(checks)) + "\n"
        runner += (
            "cbuf = io.StringIO()\n"
            "sys.stdout = cbuf\n"
            "cerr = None\n"
            "try:\n"
            "    exec(compile(check_src, '<pruebas>', 'exec'), ns)\n"
            "except BaseException as e:\n"
            "    cerr = type(e).__name__ + ': ' + str(e)\n"
            "finally:\n"
            "    sys.stdout = old\n"
            "print('__CHK__' + json.dumps({'out': cbuf.getvalue(), 'err': cerr}))\n"
        )
    run_file = tmpdir / "runner.py"
    run_file.write_text(runner, encoding="utf-8")
    env = dict(os.environ)
    env["PYTHONIOENCODING"] = "utf-8"
    env["PYTHONUTF8"] = "1"
    try:
        proc = subprocess.run(
            [sys.executable, "-X", "utf8", str(run_file)],
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=TIMEOUT,
            env=env,
            cwd=str(tmpdir),
        )
    except subprocess.TimeoutExpired:
        return False, "timeout"
    out = proc.stdout
    if "__OUT_BEGIN__" not in out or "__OUT_END__" not in out:
        return False, f"runner failed: {proc.stderr.strip()[-300:]}"
    body = out.split("__OUT_BEGIN__\n", 1)[1].split("\n__OUT_END__", 1)[0]
    if body.endswith("\n") and not normalize(body).endswith("\n"):
        pass
    lines = body.split("\n")
    if lines and lines[-1] == "":
        lines = lines[:-1]
    user_out = "\n".join(lines)
    err_line = [ln for ln in out.splitlines() if ln.startswith("__ERR__")]
    error = json.loads(err_line[-1][len("__ERR__"):]) if err_line else None

    if error:
        return False, f"runtime error: {error}"
    if expect is not None and normalize(user_out) != normalize(expect):
        return False, f"stdout mismatch: expected {normalize(expect)!r}, got {normalize(user_out)!r}"
    if checks:
        chk_lines = [ln for ln in out.splitlines() if ln.startswith("__CHK__")]
        if not chk_lines:
            return False, "no test marker"
        info = json.loads(chk_lines[-1][len("__CHK__"):])
        if info["err"]:
            return False, f"check error: {info['err']}"
        marker = [ln for ln in info["out"].splitlines() if ln.startswith(MARKER)]
        if not marker:
            return False, "no test marker"
        result = json.loads(marker[-1][len(MARKER):])
        if not result.get("ok"):
            return False, f"checks failed: {result.get('msg')}"
    return True, "ok"


def main() -> int:
    path = Path(sys.argv[1] if len(sys.argv) > 1 else "tests/.course.json")
    data = json.loads(path.read_text(encoding="utf-8"))
    failures = []
    with tempfile.TemporaryDirectory() as td:
        tmpdir = Path(td)
        for ex in data:
            ok, detail = evaluate(ex, ex["solution"], tmpdir)
            if not ok:
                failures.append(f"[SOLUTION] {ex['id']}: {detail}")
                continue
            if ex["starter"] != ex["solution"]:
                ok_starter, _detail = evaluate(ex, ex["starter"], tmpdir)
                if ok_starter:
                    failures.append(f"[STARTER] {ex['id']}: the starter code already passes; make the exercise non-trivial")
    total = len(data)
    if failures:
        print(f"FAIL: {len(failures)} problem(s) in {total} code exercises")
        for f in failures:
            print(" -", f)
        return 1
    print(f"OK: {total} code exercises pass with their solution and fail with their starter")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
