# Pranav Shetty — Portfolio

Minecraft-themed personal portfolio for **Pranav Shetty**, Computer Science undergraduate at PES University (2023–2027), working on machine learning, healthcare AI, and backend systems.

**Live site:** https://pranavv-shettyy.vercel.app

## What it is

An interactive portfolio with a voxel character, quest log, inventory grid, enchantment table, and a server-connect screen — built to present projects and experience in a format that is more memorable than a plain résumé page.

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS
- Three.js (3D voxel character)
- Motion (animation)
- Lucide icons
- Express (server-side API, including Gemini integration)

## Run locally

```bash
npm install
npm run dev
```

The dev server runs on port 3000. To build for production:

```bash
npm run build
npm run preview
```

Copy `.env.example` to `.env` and fill in your own values before running features that need API keys. Never commit a real `.env`.

## Selected projects

- [Clinical Notes RAG API](https://github.com/Pranavshetty18/clinical-rag-api) — FastAPI retrieval-augmented QA over synthetic physiotherapy notes, with cited structured answers, structured patient summaries, and pre-storage PII redaction.
- [HP-RAG Lite](https://github.com/Pranavshetty18/hp-rag-lite) — privacy-aware hybrid retrieval (BM25 + TF-IDF, Reciprocal Rank Fusion) with role-based access enforced before search, PII redaction, and a hash-chained audit log.
- [Neuromorphic Computing Study](https://github.com/Pranavshetty18/neuromorphic-computing-study) — seven experiments on ANN vs SNN accuracy, energy, and robustness, with a live browser demo.
- [Digital Lending Marketplace](https://github.com/Pranavshetty18/digital-lending-marketplace) — Java 17 / Spring Boot 3 / PostgreSQL backend with a matching engine, rule-based underwriting, and EMI scheduling.
- [Trade Reconciliation Analytics](https://github.com/Pranavshetty18/trade-reconciliation-analytics) — BigQuery + Looker Studio pipeline detecting and classifying trade settlement breaks.

## Connect

- GitHub: https://github.com/Pranavshetty18
- LinkedIn: https://www.linkedin.com/in/pranav-s-57a665362
