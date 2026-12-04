"""KA-02: full Lane root articles for a list of roots (Python stdlib).

Reads the pinned Alpheios Lane checkout, verifies every file it touches against
lane-source-manifest.json, and writes one JSON file with every entry under each requested
root article (`div2 type="root"`), not only the first Form I entry. Text is verbatim apart from
whitespace and markup removal; sense milestones are kept as [n]. Locators match
extract_lane_full.py (`<path>#root-N`, `<path>#entry-N`).
"""
import argparse
import json
from pathlib import Path
import re
import xml.etree.ElementTree as ET

from extract_lane_full import PIN, SOURCE, LICENSE, git_blob, root_search_key, source_id


def rendered_text(element):
    """Text of an element with sense milestones as [n]; markup removed, whitespace normalised."""
    parts = []

    def walk(node):
        if node.text:
            parts.append(node.text)
        for child in node:
            if child.tag == "milestone" and child.get("unit") == "sense":
                parts.append(f" [{child.get('n')}] ")
            else:
                walk(child)
            if child.tail:
                parts.append(child.tail)

    walk(element)
    return " ".join("".join(parts).split())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Pinned Alpheios repository checkout")
    parser.add_argument("output", type=Path, help="JSON file to write (must not exist)")
    parser.add_argument(
        "roots",
        nargs="+",
        help="Roots without spaces or harakat, e.g. غفر. Lane spells a hamza as ا or أ where "
        "Wiktionary writes ء: give such a root as <wiktionary root>=<Lane heading>, e.g. سءل=سأل. "
        "The output is keyed by the first spelling.",
    )
    parser.add_argument(
        "--pick",
        action="append",
        default=[],
        metavar="ROOT=FILE",
        help="Keep only the article of ROOT that lies in FILE (a file name such as uq1.xml). For a "
        "root that the pinned corpus holds twice, in two overlapping files (قدم، قلم in uq1.xml and "
        "uq2.xml, ذكر in u_0.xml and ua0.xml). Without --pick every article is kept.",
    )
    args = parser.parse_args()
    picks = dict(item.split("=", 1) for item in args.pick)
    requested = []
    for item in args.roots:
        name, _, lane_head = item.partition("=")
        requested.append((name, lane_head or name))
    args.roots = [name for name, _ in requested]

    pin = json.loads(PIN.read_text(encoding="utf-8"))
    wanted = {root_search_key(lane_head): name for name, lane_head in requested}
    found = {}
    for item in pin["files"]:
        path = item["path"]
        data = (args.source / path).read_bytes()
        if len(data) != item["bytes"] or git_blob(data) != item["gitBlob"]:
            raise ValueError(f"Pinned source mismatch: {path}")
        if re.search(rb"<!DOCTYPE|<!ENTITY", data, re.IGNORECASE):
            raise ValueError(f"Unexpected DTD or entity declaration: {path}")
        document = ET.fromstring(data)
        all_entries = list(document.iter("entryFree"))
        ordinal_of = {entry: ordinal for ordinal, entry in enumerate(all_entries, 1)}
        for ordinal, root in enumerate(document.findall(".//div2[@type='root']"), start=1):
            head = root.find("head")
            label = " ".join("".join(head.itertext()).split())
            key = root_search_key(label)
            if key not in wanted:
                continue
            entries = []
            for entry in root.iter("entryFree"):
                entries.append({
                    "id": source_id(entry),
                    "locator": f"{path}#entry-{ordinal_of[entry]}",
                    "key": entry.get("key"),
                    "type": entry.get("type"),
                    "itypes": [rendered_text(i) for i in entry.findall("./form/itype")],
                    "text": rendered_text(entry),
                })
            found.setdefault(wanted[key], []).append({
                "locator": f"{path}#root-{ordinal}",
                "head": label,
                "entries": entries,
            })
    for root, file_name in picks.items():
        kept = [a for a in found.get(root, []) if a["locator"].split("/")[-1].startswith(f"{file_name}#")]
        if len(kept) != 1:
            raise ValueError(f"--pick {root}={file_name}: expected exactly one article, found {len(kept)}")
        found[root] = kept
    missing = [root for root in args.roots if root not in found]
    if missing:
        raise ValueError(f"Roots without a Lane article: {missing}")
    result = {
        "schema": 1,
        "sourceId": "lane",
        "source": SOURCE,
        "sourceCommit": pin["revision"],
        "license": LICENSE,
        "extract": "Every entry under the root article (div2 type=root) of each listed root, "
        "markup removed, sense milestones kept as [n], whitespace normalised. Wording unchanged.",
        "roots": {root: found[root] for root in args.roots},
    }
    with args.output.open("x", encoding="utf-8", newline="\n") as handle:
        json.dump(result, handle, ensure_ascii=False, indent=1)
        handle.write("\n")
    for root, articles in result["roots"].items():
        print(root, [(a["locator"], len(a["entries"]), sum(len(e["text"]) for e in a["entries"])) for a in articles])


if __name__ == "__main__":
    main()
