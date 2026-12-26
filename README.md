# Free n8n + AI Workflow: Automated Daily Digest (Self-Hosted, $0/mo)

A clean, production-tested `n8n` workflow you can import in 2 minutes to automate daily summaries and triage — running 100% self-hosted on free-tier AI APIs with zero Zapier or Make subscriptions.


| Option | What You Get | Price | Order / Access |
| :--- | :--- | :--- | :--- |
| **Free MIT Repo** | 1 starter n8n workflow JSON + `docker-compose.yml` | **$0** | Included in this repo |
| **Complete 5-Workflow Pro Pack** | All 5 production n8n JSONs (Email Triage, Lead Scoring, Telegram AI Bot, Obsidian Digest, 3-Tier Free AI Router) + Obsidian Starter Vault + Prompt Pack + Setup Guide | **$19 USD** (Launch Price until Jan 5, 2027) | [Instant Order via PayPal Invoice](https://lucasyurisolano-dev.github.io/n8n-obsidian-daily-digest/#instant-order) |
| **Done-For-You 48h Setup** | Complete 5-Workflow Pack + custom install & wiring of 1 workflow on your self-hosted stack | **$79 USD** (one-time) | [Book 48h Setup](https://lucasyurisolano-dev.github.io/n8n-obsidian-daily-digest/#instant-order) |

> **Zero subscriptions.** Pay via PayPal Invoice. Includes 14-day EU/UK withdrawal notice. Need a non-technical 24h landing page or Zapier/Make migration instead? See [SwiftSetup24 ($49 / $99)](https://lucasyurisolano-dev.github.io/done-for-you-24h/#instant-order).

## What This Free Workflow Does
- Collects incoming notes/items automatically on a schedule or webhook.
- Sends them through a structured AI prompt using free-tier LLM APIs (no paid OpenAI subscription required).
- Outputs a clean, formatted Markdown digest ready for **Obsidian**, **Telegram**, or **Email**.

## Quick Start (3 Minutes)
1. **Run self-hosted `n8n`** (or use your existing instance):
   ```bash
   docker compose up -d
   ```
2. Open `http://localhost:5678` in your browser.
3. Click **Workflows → Import from File** and select `obsidian-daily-digest-free.json`.
4. Add your free-tier API key in the workflow credentials panel.
5. Click **Test Workflow** and verify the Markdown output.

## Repository Contents
- `obsidian-daily-digest-free.json` — Ready-to-import `n8n` workflow file.
- `docker-compose.yml` — Minimal self-hosted `n8n` setup.
- `README.md` — Setup and customization instructions.

---

## Want the Complete 5-Workflow Stack for 2027?

If this free template saves you time, check out the **New Year 2027 AI + n8n Automation Bundle** (Launch price: **$19 USD** until Jan 5, 2027 — one-time PayPal Invoice, zero subscriptions):

- **5 Tested `n8n` JSON Workflows:** AI Email Triage, Lead Capture → Sheet/Notion + Alert, Telegram AI Assistant Bot, Obsidian Daily Digest Auto-Filer, and Free-Tier Multi-API AI Router.
- **Obsidian Starter Vault** + copy-paste prompt pack.
- **10-Minute English Setup Guide** + full `docker-compose.yml`.
- **Optional Done-For-You 48h Setup ($79):** Want us to install and wire 1 workflow directly into your stack? Available on the same page.

👉 **[Get the New Year 2027 Bundle ($19) or 48h Setup ($79)](https://lucasyurisolano-dev.github.io/n8n-obsidian-daily-digest/#instant-order)**

## License
MIT License — free to use, fork, and adapt for personal or commercial projects.
