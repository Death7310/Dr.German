#!/usr/bin/env python3
"""Batch German text-to-speech with Piper. Driven by tools/gen-audio.mjs.

Reads jobs (JSON lines: {"text", "voice": "m"|"f", "out": "file.wav"}) and writes 16-bit mono WAV files,
peak-normalised, with a short silence pad. The voice models are loaded once.

Medical German is full of Greek/Latin words whose stress the phonemiser gets wrong (it stresses the
first syllable: "DYSpnoe"). Two fixes are applied before synthesis:
  * lexicon.json "words": exact word -> replacement text or [[inline phonemes]]
  * suffix stress rules: -itis, -ose, -om, -ie ... carry the main stress in German
"""
import argparse, json, re, sys, wave
import numpy as np
from piper import PiperVoice

RULES = [  # (spelling suffix, phoneme suffix whose first vowel takes the main stress)
    (r"itis$", r"iːtɪs$"), (r"osis$", r"oːzɪs$"), (r"ose$", r"oːzə$"), (r"ase$", r"aːzə$"),
    (r"ese$", r"eːzə$"), (r"yse$", r"yːzə$"), (r"om$", r"oːm$"), (r"em$", r"eːm$"),
    (r"pnoe$", r"oːə$"), (r"rrhö$", r"øː$"), (r"ie$", r"iː$"), (r"ien$", r"iːən$"),
]
NO_RULE = {"Außerdem", "Trotzdem", "Seitdem", "Nachdem", "Indem", "Zudem", "Ehedem", "Wodurch"}
PAD = 0.12  # seconds of silence at both ends, so MP3 encoder delay never clips a consonant


def phon(voice, word):
    return "".join("".join(s) for s in voice.phonemize(word))


def fix_word(voice, lex, word, log):
    if word in lex:
        return lex[word]
    if len(word) < 6 or not word[0].isupper() or word in NO_RULE:
        return None
    for spelling, ph in RULES:
        if not re.search(spelling, word):
            continue
        p = phon(voice, word).strip()
        bare = p.replace("ˌ", "")
        m = re.search(ph, bare.replace("ˈ", ""))
        if not m:
            return None
        # position of the suffix vowel in the string that still carries the original stress mark
        plain = bare.replace("ˈ", "")
        fixed = plain[: m.start()] + "ˈ" + plain[m.start():]
        old = bare.find("ˈ")
        if old != -1 and old < m.start():  # keep the old main stress as a secondary stress
            fixed = fixed[:old] + "ˌ" + fixed[old:]
        if fixed.replace("ˌ", "") == bare:
            return None
        log.append(f"{word}: {p} -> {fixed}")
        return "[[" + fixed + "]]"
    return None


def prepare(voice, lex, text, log):
    def sub(m):
        r = fix_word(voice, lex, m.group(0), log)
        return r if r is not None else m.group(0)
    return re.sub(r"[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß.\-]*[A-Za-zÄÖÜäöüß]|[A-Za-zÄÖÜäöüß]", sub, text)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--jobs", required=True)
    ap.add_argument("--voice-m", required=True)
    ap.add_argument("--voice-f")
    ap.add_argument("--lexicon")
    a = ap.parse_args()
    voices = {"m": PiperVoice.load(a.voice_m)}
    voices["f"] = PiperVoice.load(a.voice_f) if a.voice_f else voices["m"]
    lex = json.load(open(a.lexicon, encoding="utf-8"))["words"] if a.lexicon else {}
    log, n = [], 0
    for line in open(a.jobs, encoding="utf-8"):
        job = json.loads(line)
        v = voices[job.get("voice", "m")]
        text = prepare(v, lex, job["text"].replace("_", " "), log)
        audio = np.concatenate([c.audio_float_array for c in v.synthesize(text)])
        peak = float(np.max(np.abs(audio))) or 1.0
        audio = audio * (0.84 / peak)  # about -1.5 dBFS
        sr = v.config.sample_rate
        pad = np.zeros(int(sr * PAD), dtype=np.float32)
        pcm = (np.concatenate([pad, audio, pad]) * 32767).astype(np.int16)
        with wave.open(job["out"], "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())
        n += 1
    for l in sorted(set(log)):
        print("stress:", l)
    print(f"synthesised {n} clips", file=sys.stderr)


if __name__ == "__main__":
    main()
