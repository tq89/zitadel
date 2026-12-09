#!/usr/bin/env python3
"""Kiểm chỉ mục quy ước và trigger phát hành VNPCCC từ checkout hiện tại."""
import re
import sys
from collections import Counter
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]
RULE = r"NT \d+|C\.\d+|A|B|Git|Audit|§1\.6"
errors = []


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


def require(condition, description):
    if not condition:
        errors.append(description)


def check_index(actual, expected, source):
    for entry in sorted(set(actual) | set(expected)):
        require(actual[entry] == expected[entry], f"{source} · mục lệch {entry}")


def next_id(text, pattern, source):
    found = re.findall(pattern, text, re.MULTILINE)
    require(len(found) == 1, f"{source} · cần đúng một ID kế tiếp")
    return int(found[0]) if len(found) == 1 else None


def section(source, marker):
    match = re.search(rf"<!-- {marker} START -->\n(.*?)<!-- {marker} END -->", source, re.DOTALL)
    require(match is not None, f"Thiếu vùng {marker}")
    return match[1] if match else ""


def check_rules():
    starter = read("CLAUDE.md")
    index = read("docs/quy-uoc-chu-du-an.md")
    require(len(starter.splitlines()) <= 150, "CLAUDE.md vượt 150 dòng")
    require("[CLAUDE.md](CLAUDE.md)" in read("AGENTS.md"), "AGENTS.md thiếu liên kết CLAUDE.md")

    expected_paths = Counter()
    for path in sorted((ROOT / "docs/quy-uoc").glob("*.md")):
        contents = path.read_text(encoding="utf-8")
        full = re.findall(rf"^### ({RULE}) — .+ \(\d{{4}}-\d{{2}}-\d{{2}}\)$", contents, re.MULTILINE)
        short = re.findall(rf"^- \*\*({RULE})\*\* — ", section(contents, "SUMMARY"), re.MULTILINE)
        check_index(Counter(short), Counter(full), path.name)
        expected_paths.update((code, path.name) for code in full)

    rule_counts = Counter()
    for (code, _), count in expected_paths.items():
        rule_counts[code] += count
    for code, count in rule_counts.items():
        require(count == 1, f"Mã {code} xuất hiện nhiều lần trong toàn văn")

    rows = re.findall(
        rf"^\| \*\*({RULE})\*\* \| [^|]+ \| [^|]+ \| \[[^\]]+\]\(quy-uoc/([^/]+\.md)\) \|$",
        index,
        re.MULTILINE,
    )
    check_index(Counter(rows), expected_paths, "Mục lục quy ước")

    startup_entries = Counter()
    for row in section(starter, "RULE INDEX").splitlines():
        match = re.fullmatch(r"- \[[^\]]+\]\(docs/quy-uoc/([^/]+\.md)\) · (.+)", row)
        require(match is not None, f"Chỉ mục CLAUDE.md · dòng sai khuôn {row}")
        if match:
            path, codes = match.groups()
            startup_entries.update((code, path) for code in re.findall(rf"\*\*({RULE})\*\*", codes))
    check_index(startup_entries, expected_paths, "Chỉ mục CLAUDE.md")

    counter = next_id(index, r"^\*\*Mã kế tiếp: C\.(\d+)\*\*$", "Mục lục quy ước")
    highest_rule = max((int(code[2:]) for code in rule_counts if code.startswith("C.")), default=0)
    require(counter == highest_rule + 1, "Mục lục quy ước · mã kế tiếp sai")
    expected_codes = (
        {f"C.{number}" for number in range(1, highest_rule + 1)}
        | {f"NT {number}" for number in range(9)}
        | {"A", "B", "Git", "Audit", "§1.6"}
    )
    check_index(rule_counts, Counter(expected_codes), "Bộ mã quy ước")
    return len(rule_counts)


def check_lessons():
    index = read("docs/lessons.md")
    expected = Counter()
    for path in sorted((ROOT / "docs/kinh-nghiem").glob("*.md")):
        codes = re.findall(r"^## (L\d+) — .+ \(\d{4}-\d{2}-\d{2}\)$", path.read_text(encoding="utf-8"), re.MULTILINE)
        expected.update((code, path.name) for code in codes)
    rows = re.findall(
        r"^- \*\*(L\d+)\*\* \(\d{4}-\d{2}-\d{2}\) — .+ → \[[^\]]+\]\(kinh-nghiem/([^/]+\.md)\)$",
        index,
        re.MULTILINE,
    )
    check_index(Counter(rows), expected, "Mục lục bài học")
    counts = Counter()
    for (code, _), count in expected.items():
        counts[code] += count
    for code, count in counts.items():
        require(count == 1, f"Mã {code} xuất hiện nhiều lần trong bài học")
    counter = next_id(index, r"^\*\*ID kế tiếp: L(\d+)\*\*$", "Mục lục bài học")
    require(counter == max((int(code[1:]) for code in counts), default=0) + 1, "Mục lục bài học · ID kế tiếp sai")
    return len(counts)


def check_requests():
    history = read("docs/lich-su-yeu-cau.md")
    codes = re.findall(r"^- (?:~~)?\[[ x]\] \*\*YC-(\d+)\*\*", history, re.MULTILINE)
    require(len(codes) == len(set(codes)), "Lịch sử yêu cầu có mã trùng")
    counter = next_id(history, r"^\*\*Mã kế tiếp: YC-(\d+)\*\*$", "Lịch sử yêu cầu")
    require(counter == max((int(code) for code in codes), default=0) + 1, "Lịch sử yêu cầu · mã kế tiếp sai")
    return len(codes)


def read_workflow(name):
    path = f".github/workflows/{name}.yml"
    return yaml.load(read(path), Loader=yaml.BaseLoader)


def check_release_workflows():
    names = ("vnpccc-main-images", "vnpccc-core-image", "vnpccc-login-image")
    for name in names:
        workflow = read_workflow(name)
        require(set(workflow.get("on", {})) == {"workflow_dispatch"}, f"{name} · chỉ cho phép workflow_dispatch")
    login = read_workflow("vnpccc-login-image")
    latest = (login["on"].get("workflow_dispatch") or {}).get("inputs", {}).get("push_latest", {})
    require(latest.get("default") == "false", "Login V2 · latest phải tắt mặc định")

    sync = read_workflow("vnpccc-sync-upstream")
    sync_text = read(".github/workflows/vnpccc-sync-upstream.yml")
    require("createWorkflowDispatch" not in sync_text and "gh workflow run" not in sync_text, "Sync · còn gọi workflow khác")
    require(sync.get("permissions", {}).get("actions") != "write", "Sync · còn quyền ghi Actions")
    confirm = sync["on"]["workflow_dispatch"]["inputs"]["confirm_rebase"]
    require(confirm.get("default") == "false", "Sync · xác nhận cập nhật nhánh phải tắt mặc định")
    push = [step for step in sync["jobs"]["sync"]["steps"] if "git push" in step.get("run", "")]
    expected_guard = "github.event_name == 'workflow_dispatch' && inputs.confirm_rebase && steps.verify.outcome == 'success'"
    require(len(push) == 1 and push[0].get("if") == expected_guard, "Sync · push cần chạy tay, xác nhận và qua kiểm")
    return len(names) + 1


def main():
    try:
        rules = check_rules()
        lessons = check_lessons()
        requests = check_requests()
        workflows = check_release_workflows()
    except (OSError, TypeError, KeyError, yaml.YAMLError) as error:
        print(f"Không đọc được dữ liệu cổng kiểm · {error}", file=sys.stderr)
        return 1
    if errors:
        for error in errors:
            print(error, file=sys.stderr)
        return 1
    print(f"Đạt · {rules} mã quy ước · {lessons} bài học · {requests} yêu cầu · {workflows} workflow VNPCCC")
    return 0


if __name__ == "__main__":
    sys.exit(main())
