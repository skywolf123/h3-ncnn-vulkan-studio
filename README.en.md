# h3-ncnn-vulkan-studio — web dashboard for H3 video generation

**Other languages:** [简体中文](README.md) ・ [Русский](README.ru.md)

A web control panel for [h3-ncnn-vulkan](https://github.com/nihui/h3-ncnn-vulkan).
One dependency-free Python file plus a static frontend: it scans the GPUs, keeps a job
queue and browses the result gallery.

> A fork of [Z0ntiQ/h3-dashboard](https://github.com/Z0ntiQ/h3-dashboard) (interface brand
> “H3 Studio”) with a **Simplified Chinese / English / Russian interface** and a set of
> practical fixes.

## Interface language

The `中文 / EN / RU` switch sits in the top right corner. The choice is stored in the
browser and sent to the server, so **validation errors and failure advice returned by the
server switch language too**.

- The first visit picks the language from the browser
- Static strings live in `dashboard/web/i18n.js`
- Server strings live in `SERVER_MSG` inside `dashboard/server.py`
- Presets and templates carry `label_zh` / `label_en` / `label_ru`

> Prompt bodies are always English — H3 only accepts English prompts, and the panel
> rejects CJK characters outside the `<d>[Chinese]…</d>` dialogue markers.

## Features

- **GPU picker** — live temperature and free memory via `nvidia-smi`, selected by the
  generator's real device index
- **Four modes** — `t2va` (text to video), `fl2va` (first/last frame), `ref2va`
  (multimodal reference), `refine` (video enhancement)
- **Canvas presets** — the resolutions the engine recommends (384×256 … 1920×1088), plus
  manual entry; the server enforces multiples of 32
- **Frame tiers** — 22 / 56 / 73 / 107 / 124 frames with durations, or type any value
- **Budgets** — VRAM / RAM slider *and* number field; `0` means automatic
- **Job queue** — progress, stage, failure reason and suggested fix
- **Gallery** — delete finished clips in place
- **Full JSON API** — every command is confirmed by readback

## Changes against upstream

| File | Change |
|---|---|
| `dashboard/web/i18n.js` | new: zh/en/ru dictionaries, `t()`, language switch and persistence |
| `dashboard/web/index.html` | all text driven by `data-i18n`, language switch added |
| `dashboard/web/app.js` | strings go through i18n; GPU cards render by real index; budget slider and number field are two-way synced |
| `dashboard/web/style.css` | language switch, field validation styling |
| `dashboard/server.py` | `lang` setting plus the `SERVER_MSG` catalogue; snapshot ships `label_en` |
| `dashboard/web/presets.json` | added `label_en`; presets aligned to 832×480 / 107 frames / VRAM 7000 |
| `dashboard/web/prompts.json` | added `label_en` |

Bugs fixed:

- `nvidia-smi` returning a fractional temperature made `int()` raise and the panel saw
  no GPU at all
- GPU indices were renumbered, so `-g` pointed at the integrated GPU
- LoRA arguments were joined into a single `path:strength` value the engine rejects
- Chinese prompts silently produced unrelated output (the tokenizer is English-only)

## Running

```bash
python dashboard/server.py --port 8790 --root <generator directory>
# open http://<host>:8790/
```

`--root` points at the directory that contains `h3-ncnn-vulkan.exe` and `models/`.

Without Python you can use [uv](https://docs.astral.sh/uv/):

```powershell
uv run --python 3.13 python dashboard/server.py --port 8790 --root E:\AI-VideoGen\H3\app\h3-ncnn-vulkan-20261127-windows
```

The Windows launcher `H3-Studio.exe` (C#, dependency-free) starts the server, keeps a
tray icon and writes `logs/panel.log`; the source is `build/H3-Studio.cs`.

## Tests

```bash
python TESTS/matrix.py   # 26 "command → readback" checks, two passes
```

The API contract is in [SPEC.md](SPEC.md).

## Layout

```
dashboard/server.py   # core: API, queue, GPU probing, validation, server strings
dashboard/web/        # frontend: index.html, app.js, i18n.js, style.css
dashboard/web/*.json  # presets and prompt templates (three labels each)
TESTS/matrix.py       # acceptance matrix written against SPEC
design/               # design mock-ups v1–v4
reference-readme.md   # archived README of the h3-ncnn-vulkan generator (nihui)
```

## Security

The panel starts an HTTP service on the local machine and can execute the generator.
It listens on `0.0.0.0` by default — add authentication and firewall rules before
exposing it.

## License

MIT. The `h3-ncnn-vulkan` generator is a separate project by nihui and is not part of
this repository.

## Other languages

- [简体中文 — README.md](README.md)
- [Русский — README.ru.md](README.ru.md)

