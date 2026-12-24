# Local Offline Voice Synthesis Research

Date: 24 December 2026
Scope: Generating additional contextual dialogue lines (weather, seasonal greetings, personal milestones) for `Koi-Arcana` navigators while keeping all character voice assets strictly local and offline.

## Hardware and dataset baseline

From `docs/spec_device.md` and the local `manosaba` archive:

| Resource | Specification |
|---|---|
| Host CPU | AMD Ryzen 7 7700 (8 cores, 16 threads) |
| Memory | 48 GB DDR5 (47.1 GB usable) |
| GPU | AMD Radeon RX 7600 XT (16 GB VRAM) |
| Existing Conda environments | `vc-train` (Python 3.11), `hai` (Python 3.11), currently CPU-only PyTorch |
| WSL2 | Ubuntu 24.04.2 LTS (23 GB RAM default, no Docker integration enabled) |
| Clean source clips | 26,083 `.ogg` character recordings in `manosaba_audio/voice/` (Hiro ~5,436 short/med, Ema ~5,153, Sherry ~1,700+, Meruru ~911) |

## Candidate open-source engines

| Engine | Cloning method | Japanese accuracy | Cantonese / HK support | Emotion control | Offline fit on RX 7600 XT |
|---|---|---|---|---|---|
| Style-Bert-VITS2 | Fine-tune on 10 min to 1 hr clean clips per character | Highest (MeCab + OpenJTalk pitch-accent dictionaries) | Limited (Japanese primary) | Dedicated style vectors and emotion sliders | Strongest fit once fine-tuned; fast inference on CPU or ROCm |
| GPT-SoVITS (v2 / v3) | Few-shot (5 s to 1 min) or lightweight LoRA | High (frontend phoneme dependent) | Good cross-lingual support (Cantonese, Mandarin, Japanese, English) | Follows reference clip prosody closely | Practical on Windows; best option if cross-lingual HK lines are needed |
| CosyVoice 2 | Zero-shot (3 s to 10 s reference audio) | High | Strong multilingual flow-matching | Expressive natural breath, laughter, pauses | Heavier runtime; primarily Linux/WSL2 setups |

## AMD RX 7600 XT execution paths

No CUDA GPU is installed, so training and inference on PC Doggy follow one of three paths:

1. ROCm on WSL2 Ubuntu 24.04 (verify gfx1102 / RX 7600 XT compatibility before committing a full fine-tune).
2. DirectML or ONNX Runtime on Windows for inference only (works well for Style-Bert-VITS2 exported ONNX models).
3. Offline CPU batch generation across 16 Ryzen 7 7700 threads for pre-baked short clips (slow for fine-tuning, acceptable for rendering 20 to 60 short `.ogg` utterances once after a model exists).

## Recommended architecture for Koi-Arcana

Pre-bake contextual audio clips locally rather than streaming live TTS to a mobile browser:

1. Keep the mobile PWA lightweight, instant, and zero-cost. Phone playback only reads static `.ogg` Opus files from `public/assets/audio/voice/custom/`.
2. Reference generated files cleanly through the existing `VoiceLine.audio` field inside `src/packs/manosaba.ts`. Missing clips automatically fall back to silent text lines with subtle UI SFX (`audio: null`), as already implemented in `v2`.
3. Prefer Style-Bert-VITS2 if every spoken line stays in Japanese (matching the original game audio while UI text displays Hong Kong Traditional Chinese or Japanese). Prefer GPT-SoVITS only if spoken Cantonese or cross-lingual synthesis becomes a priority.

## Privacy and approval boundary

No project assets, voice clips, or transcripts have been sent to any external API or cloud voice service, no paid services have been used, and no synthetic voice audio has been generated or published. Approval is required before installing GPU/TTS dependencies, training a local model, or committing generated voice clips.
