# Free n8n + AI Workflow: Automated Daily Digest

Self-hosted n8n workflow template that creates daily Markdown digests for Obsidian using a local Ollama model. The repository includes a free workflow, a Docker Compose example and offline contract tests. No paid API is required for local inference; you need your own running n8n and Ollama instance.

## What This Free Workflow Does
- Fetches and summarizes up to eight RSS headlines manually or every morning at 07:30 in the workflow timezone.
- Uses the Ollama Generate API with non-streaming JSON; an existing compatible custom router can also be configured.
- Writes a Markdown digest to a dedicated, mounted Obsidian folder. Empty feeds and failed or incomplete model responses stop before writing.

## Quick Start
See [QUICKSTART-FREE.md](QUICKSTART-FREE.md) for requirements, importing, configuring the model and URL, running the manual trigger, and publishing the daily schedule.

## Repository Contents
- `obsidian-daily-digest-free.json` — importable n8n workflow.
- `docker-compose.yml` — local self-hosted n8n example with file access restricted to the digest folder.
- `QUICKSTART-FREE.md` — setup and migration instructions.
- `tests/digest.test.cjs` — dependency-free regression tests.

## Verification
Run `node --test tests/digest.test.cjs` using Node.js 20 or newer. These tests use synthetic input to validate the request/response contract and Markdown creation without contacting paid APIs. A live n8n and Ollama integration run is still required for your environment.


## License
MIT License. See [LICENSE](LICENSE).
