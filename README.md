# Free n8n + AI Workflow: Automated Daily Digest (Self-Hosted, $0/mo)

A clean, production-tested `n8n` workflow you can import in 2 minutes to automate daily summaries and triage — running 100% self-hosted on free-tier AI APIs with zero Zapier or Make subscriptions.

## Choose Your Setup: Free Starter vs. Pro Pack vs. Done-For-You 24h

| Option | What's Included | Delivery | Price (USD) |
|---|---|---|---|
| **Open-Source Starter (This Repo)** | Core MIT n8n workflow JSON (single RSS → AI → Markdown daily note) | Clone now | **$0** |
| **Pro Pack (5-Workflow Bundle)** | 5 production-ready n8n `.json` workflows (Multi-RSS + Deduplication + 3-Tier Free AI Failover Router + Idempotent Obsidian Writer + Telegram/Email Error Alerts), 1-command Docker Compose, and setup guide *(launch price through Jan 5, 2027)* | Instant digital delivery | **$19** |
| **Done-For-You 24h VPS Setup** | Complete self-hosted n8n + Obsidian daily digest + AI failover stack built to your feeds and delivered ready to import with a 5-minute guide (**zero passwords or logins ever shared**) | Within 24–48h | **$79** |

- **Generate your free Docker stack:** [Interactive Stack Generator](https://lucasyurisolano-dev.github.io/n8n-obsidian-daily-digest/#stack-generator)
- **Order Pro Pack ($19) or Done-For-You Setup ($79) via PayPal USD Invoice:** [Request Instant Order](https://lucasyurisolano-dev.github.io/n8n-obsidian-daily-digest/#instant-order) *(PayPal USD invoice sent automatically; 14-day EU/UK withdrawal terms apply; zero passwords ever requested).*
- **Need a non-technical 24h landing page or Make/Zapier automation instead?** [SwiftSetup24 ($49 / $99)](https://lucasyurisolano-dev.github.io/done-for-you-24h/#instant-order)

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
