"""Parse WeWIN DailyTalk PDF text into structured JSON lessons."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TEXT_PATH = ROOT / "scripts" / "_wewin_pdf_text.txt"
PDF_PATH = ROOT / "WeWIN_DailyTalk_120_Bai_Giao_Tiep_Theo_Nghe.pdf"
OUT_PATH = ROOT / "src" / "data" / "wewin-dailytalk" / "lessons.json"

MODULE_MAP = [
    (re.compile(r"Trường học", re.I), "school", "School English", "Trường học"),
    (re.compile(r"Y tế", re.I), "healthcare", "Healthcare English", "Y tế"),
    (re.compile(r"Tư vấn bán hàng", re.I), "sales", "Sales English", "Tư vấn bán hàng"),
    (re.compile(r"CEO gặp khách hàng", re.I), "business", "Business English", "CEO gặp khách hàng"),
    (re.compile(r"Logistics", re.I), "logistics", "Logistics English", "Logistics"),
    (re.compile(r"Luật", re.I), "legal", "Legal English", "Luật"),
    (re.compile(r"Spa\s*&\s*Clinic", re.I), "spa", "Spa and Clinic English", "Spa & Clinic"),
    (re.compile(r"Dental Clinic", re.I), "dental", "Dental English", "Dental Clinic"),
]

HEADER_RE = re.compile(
    r"WEWIN DAILY TALK\s*\n(.+?)/\s*Bài\s+(\d+)\s*\n(.+?)\n(.+?)\nHỘI THOẠI",
    re.S,
)

# Runtime resolves Kokoro vs OpenAI voice ids; store gender only via voice field.
FEMALE_VOICE = "nova"
MALE_VOICE = "onyx"


def ensure_text() -> str:
    if TEXT_PATH.exists():
        return TEXT_PATH.read_text(encoding="utf-8")
    from pypdf import PdfReader

    reader = PdfReader(str(PDF_PATH))
    text = "\n".join((p.extract_text() or "") for p in reader.pages)
    TEXT_PATH.write_text(text, encoding="utf-8")
    return text


def module_meta(header: str):
    for rx, mid, en, vi in MODULE_MAP:
        if rx.search(header):
            return mid, en, vi
    raise ValueError(f"Unknown module header: {header!r}")


def bold_phrases(text: str, vocab_en: list[str]) -> list[str]:
    lower = text.lower()
    hits: list[tuple[int, int, str]] = []
    for en in vocab_en:
        needle = en.strip().lower()
        if not needle:
            continue
        start = 0
        while True:
            at = lower.find(needle, start)
            if at < 0:
                break
            end = at + len(needle)
            covered = any(at >= s and end <= e for s, e, _ in hits)
            if not covered:
                hits = [(s, e, surf) for s, e, surf in hits if not (s >= at and e <= end)]
                hits.append((at, end, text[at:end]))
            start = at + 1
    hits.sort(key=lambda h: (h[0], -(h[1] - h[0])))
    # de-overlap preferring earlier longer
    out: list[str] = []
    last_end = -1
    for s, e, surf in hits:
        if s < last_end:
            continue
        out.append(surf)
        last_end = e
    return out


def split_sections(block: str) -> tuple[str, str, str]:
    m_pat = re.search(r"CẤU TRÚC CÂU CẦN NHỚ", block)
    m_voc = re.search(r"TỪ VỰNG\s*&?\s*CỤM TỪ", block)
    m_role = re.search(r"ĐÓNG VAI", block)
    if not (m_pat and m_voc and m_role):
        raise ValueError("Missing section markers")
    dialogue = block[: m_pat.start()]
    patterns = block[m_pat.start() : m_voc.start()]
    vocab = block[m_voc.start() : m_role.start()]
    return dialogue, patterns, vocab


def looks_english_utterance(ln: str) -> bool:
    """English dialogue line (vs a short speaker label)."""
    if re.search(r"[.?!]$", ln):
        return True
    # Length 3+ avoids splitting Vietnamese words on ASCII fragments (tr + ường → tr, ng)
    words = re.findall(r"[A-Za-z']{3,}", ln)
    if len(words) >= 3:
        return True
    if len(words) >= 2 and ("," in ln or "'" in ln or "’" in ln):
        return True
    return False


def is_speaker_role(ln: str, next_ln: str | None = None) -> bool:
    """Speaker label on its own line (Vietnamese role or short EN title like CEO)."""
    if len(ln) > 48 or ln.endswith((".", "?", "!")):
        return False
    if looks_english_utterance(ln):
        return False
    has_vi = bool(re.search(r"[À-ỹĂăÂâÊêÔôƠơƯưĐđ]", ln))
    # Vietnamese role labels (may include a short English job word, e.g. "Nhân viên logistics")
    if has_vi:
        return True
    # Short EN titles like "CEO" when the next line is dialogue
    if next_ln and looks_english_utterance(next_ln) and len(ln.split()) <= 5:
        if re.fullmatch(r"[A-Z][A-Za-z]*(?: [A-Za-z]+){0,4}", ln):
            return True
    return False


def parse_dialogue(section: str) -> tuple[list[dict], list[dict]]:
    # Drop intro labels
    body = re.sub(r"^.*?LISTEN\s*&?\s*SPEAK\s*", "", section, flags=re.S | re.I).strip()
    lines = [ln.strip() for ln in body.splitlines() if ln.strip()]
    turns: list[tuple[str, list[str]]] = []
    current_role: str | None = None
    buf: list[str] = []

    def flush():
        nonlocal current_role, buf
        if current_role and buf:
            text = re.sub(r"\s+", " ", " ".join(buf)).strip()
            turns.append((current_role, [text]))
        current_role, buf = None, []

    for i, ln in enumerate(lines):
        nxt = lines[i + 1] if i + 1 < len(lines) else None
        if is_speaker_role(ln, nxt):
            flush()
            current_role = ln
            continue
        if current_role is None:
            continue
        buf.append(ln)
    flush()

    # Build speakers in order of first appearance
    speaker_order: list[str] = []
    for role, _ in turns:
        if role not in speaker_order:
            speaker_order.append(role)

    speakers = []
    for i, role in enumerate(speaker_order):
        female = i % 2 == 0
        sid = f"s{i}"
        speakers.append(
            {
                "id": sid,
                "roleVi": role,
                "roleEn": role,  # PDF has Vietnamese roles; keep as display
                "voice": "female" if female else "male",
                "ttsVoice": FEMALE_VOICE if female else MALE_VOICE,
            }
        )
    role_to_id = {s["roleVi"]: s["id"] for s in speakers}

    dialogue = []
    for role, texts in turns:
        text = texts[0]
        dialogue.append({"speakerId": role_to_id[role], "text": text, "bold": []})

    return speakers, dialogue


def parse_patterns(section: str) -> list[dict]:
    body = re.sub(r"^.*?KEY SENTENCE PATTERNS\s*", "", section, flags=re.S | re.I).strip()
    parts = re.split(r"\n(?=\d{2}\n)", body)
    patterns = []
    for part in parts:
        part = part.strip()
        if not part:
            continue
        m = re.match(r"(\d{2})\n(.+)", part, re.S)
        if not m:
            continue
        rest = m.group(2).strip().splitlines()
        # EN may wrap; VI is lines that contain Vietnamese
        en_lines: list[str] = []
        vi_lines: list[str] = []
        for ln in rest:
            ln = ln.strip()
            if not ln:
                continue
            if re.search(r"[À-ỹ]", ln):
                vi_lines.append(ln)
            else:
                en_lines.append(ln)
        if not en_lines:
            continue
        patterns.append(
            {
                "en": re.sub(r"\s+", " ", " ".join(en_lines)).strip(),
                "vi": re.sub(r"\s+", " ", " ".join(vi_lines)).strip(),
            }
        )
    return patterns[:3]


def parse_vocab(section: str) -> list[dict]:
    body = re.sub(r"^.*?VOCABULARY\s*", "", section, flags=re.S | re.I).strip()
    parts = re.split(r"\n(?=\d{2}\n)", body)
    items = []
    for part in parts:
        part = part.strip()
        if not part:
            continue
        m = re.match(r"(\d{2})\n(.+)", part, re.S)
        if not m:
            continue
        rest = [ln.strip() for ln in m.group(2).splitlines() if ln.strip()]
        if not rest:
            continue
        en_parts: list[str] = []
        vi_parts: list[str] = []
        for ln in rest:
            if re.search(r"[À-ỹ]", ln):
                vi_parts.append(ln)
            else:
                en_parts.append(ln)
        if not en_parts:
            continue
        items.append(
            {
                "en": re.sub(r"\s+", " ", " ".join(en_parts)).strip(),
                "vi": re.sub(r"\s+", " ", " ".join(vi_parts)).strip(),
            }
        )
    return items[:8]


def parse_all(text: str) -> list[dict]:
    # Split by lesson headers
    starts = [m.start() for m in re.finditer(r"WEWIN DAILY TALK\s*\n.+?/\s*Bài\s+\d+", text)]
    lessons = []
    for i, start in enumerate(starts):
        end = starts[i + 1] if i + 1 < len(starts) else len(text)
        chunk = text[start:end]
        hm = HEADER_RE.match(chunk)
        if not hm:
            # try looser
            hm2 = re.match(
                r"WEWIN DAILY TALK\s*\n(.+?)/\s*Bài\s+(\d+)\s*\n(.+?)\n(.+?)\nHỘI THOẠI",
                chunk,
                re.S,
            )
            if not hm2:
                print("SKIP header fail at", start)
                continue
            hm = hm2
        module_header, num_s, title_en, title_vi = hm.group(1).strip(), hm.group(2), hm.group(3).strip(), hm.group(4).strip()
        mid, men, mvi = module_meta(module_header)
        number = int(num_s)
        rest = chunk[hm.end() - len("HỘI THOẠI") :]
        try:
            dialogue_s, patterns_s, vocab_s = split_sections(rest)
        except ValueError as e:
            print(f"SKIP sections {mid}-{number}: {e}")
            continue
        speakers, dialogue = parse_dialogue(dialogue_s)
        patterns = parse_patterns(patterns_s)
        vocabulary = parse_vocab(vocab_s)
        vocab_en = [v["en"] for v in vocabulary]
        for turn in dialogue:
            turn["bold"] = bold_phrases(turn["text"], vocab_en)
        lesson_id = f"{mid}-{number:02d}"
        lessons.append(
            {
                "id": lesson_id,
                "moduleId": mid,
                "moduleEn": men,
                "moduleVi": mvi,
                "number": number,
                "titleEn": re.sub(r"\s+", " ", title_en),
                "titleVi": re.sub(r"\s+", " ", title_vi),
                "speakers": speakers,
                "dialogue": dialogue,
                "patterns": patterns,
                "vocabulary": vocabulary,
            }
        )
    return lessons


def validate(lessons: list[dict]) -> None:
    print(f"Parsed {len(lessons)} lessons")
    by_mod: dict[str, int] = {}
    issues = []
    for les in lessons:
        by_mod[les["moduleId"]] = by_mod.get(les["moduleId"], 0) + 1
        if len(les["patterns"]) != 3:
            issues.append(f"{les['id']}: patterns={len(les['patterns'])}")
        if len(les["vocabulary"]) != 8:
            issues.append(f"{les['id']}: vocab={len(les['vocabulary'])}")
        if len(les["dialogue"]) < 4:
            issues.append(f"{les['id']}: dialogue={len(les['dialogue'])}")
        for t in les["dialogue"]:
            for b in t["bold"]:
                if not any(b.lower() == v["en"].lower() for v in les["vocabulary"]):
                    # surface may differ in case from vocab.en — OK if vocab contains case-insensitively
                    if not any(v["en"].lower() in t["text"].lower() and b.lower() == v["en"].lower() or b.lower() == v["en"].lower() for v in les["vocabulary"]):
                        # check substring match against vocab
                        ok = any(b.lower() == v["en"].lower() for v in les["vocabulary"])
                        if not ok:
                            issues.append(f"{les['id']}: bold {b!r} not in vocab")
    print("By module:", by_mod)
    if issues:
        print(f"{len(issues)} issues (showing up to 40):")
        for x in issues[:40]:
            print(" -", x)


def main():
    text = ensure_text()
    lessons = parse_all(text)
    validate(lessons)
    OUT_PATH.write_text(json.dumps(lessons, ensure_ascii=False, indent=2), encoding="utf-8")
    print("Wrote", OUT_PATH)


if __name__ == "__main__":
    main()
