# NIHA — Model Catalog

A React-based web application for browsing, comparing, and configuring frontier AI models across Anthropic, OpenAI, and Google.

## What's inside

**30 models** across 3 providers — complete with control parameters, benchmark scores, and capability ratings sourced directly from official API references and system cards.

| Provider | Models |
|----------|--------|
| Anthropic | Claude Haiku 4.5, Sonnet 4.6, Opus 4.6 / 4.7 / 4.8, Mythos Preview |
| OpenAI | GPT-4o mini, GPT-4.1 / mini, GPT-5 through GPT-5.5 Pro (16 models) |
| Google | Gemini 2.5 Flash-Lite / Flash / Pro, Gemini 3 Flash, 3.1 Flash-Lite / Pro, 3.5 Flash |

## Features

- **Model Catalog** — search and filter all models by provider, with specs, pricing, and tier badges
- **Configure** — full parameter editor for every model with type-appropriate controls (dropdowns, toggles, number inputs), safety color-coding, deprecated-param warnings, reset to defaults, and copy-as-JSON
- **Benchmarks** — capability score bar charts and official benchmark tables per model
- **Test** — run a prompt against any model and view latency / token / cost metrics
- **Intent Routing** — map intents to models by trust level (L0–L3)
- **Routing Rules** — define when to use which model
- **Provider Status** — check API connectivity across providers

## Control Parameters

Every model includes the full set of API control parameters extracted from official sources:

| Provider | Params | Key extras |
|----------|--------|------------|
| Claude | 22 | thinking, output_config, cache_control, container, inference_geo |
| OpenAI | 30–32 | reasoning.effort, text.verbosity, background, context_management, include |
| Gemini | 25 | thinkingConfig, safetySettings, responseModalities, generationConfig.* |

Parameters are grouped (Identity / Sampling / Reasoning / Output / Tools / Advanced), color-coded by danger level, and annotated with deprecated warnings. Source text files live in `scripts_and_data/`.

## Getting Started

### Prerequisites

Node.js 18+ and npm.

### Install and run

```sh
git clone https://github.com/abhijithreddy05/model-catalog.git
cd model-catalog
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build

```sh
npm run build
```

## Project structure

```
src/
  components/       React components (ModelCatalog, Modals, ModelCard, ...)
  data/models.json  All 30 model entries with params, benchmarks, capability scores
  index.css         Design system (pine / gold / carbon / parchment palette)

scripts_and_data/
  claude model catalog/   Claude control params + per-model text files
  openai_models/          OpenAI control params + per-model text files
  gemini_models/          Gemini control params + per-model text files
```

The `scripts_and_data/` directory contains the original reference text files (API docs, system cards, benchmark tables) that were used to build `models.json`. They are the source of truth for all parameter data.

## Stack

- React 19 + Vite 8
- Vanilla CSS (no component library)
- No backend — all data is static JSON
