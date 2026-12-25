# Free n8n Template — Obsidian Daily Digest Auto-Filer

The workflow reads an RSS feed, summarizes up to eight headlines with a local Ollama model, and creates a Markdown note in a dedicated Obsidian folder. It includes a manual trigger and a daily 07:30 trigger in your n8n timezone.

## Requirements

- Self-hosted n8n (Docker Compose sample provided).
- A running Ollama instance reachable from n8n, with an installed local model. The sample uses `gemma3:1b`; replace it in the node if needed. Local inference uses your own hardware and is not a paid API. No model is downloaded automatically.
- A writable output directory mapped at `/vault/01-Daily-Digests`. Create `vault/01-Daily-Digests` on the host before starting Compose. If you use an existing vault, mount only its digest folder and ensure the container user can write there.

## Setup

1. Run `docker compose up -d` from this repository, or use an existing self-hosted instance. Set its timezone to the desired local timezone before publishing the schedule.
2. Open `http://localhost:5678`, import `obsidian-daily-digest-free.json`, and open **Fetch RSS Feed**. Change its URL if desired.
3. Open **Summarize with Free AI**. Verify the URL and the installed model in its JSON body. The Docker sample uses `http://host.docker.internal:11434/api/generate` and `stream: false`. If Ollama runs in a separate container or on another trusted host, use its actual private network address. Do not expose the Ollama API publicly. Host-only Ollama bindings may need a private Docker-network setup to reach it.
4. Run **Manual Test Trigger** and verify the Markdown output in the mounted directory. Do not publish the schedule until the manual run succeeds. Each successful run for a given date replaces the previous digest for that date; use a dedicated generated-notes folder.
5. Publish the workflow to enable the daily schedule. A webhook is not part of this free workflow.

## Existing router migration

The older version expected a custom router with a JSON request containing `prompt` and `system` and a response containing `reply`. If you already use that router, edit **Summarize with Free AI**: replace its URL and JSON body with the router contract; the formatter still accepts `reply`. Ollama uses the documented `model`, `prompt`, `system`, `stream: false` request and `response` output instead.

The sample no longer needs `DIGEST_RSS_URL` or `AI_ROUTER_URL` environment-variable access inside workflow expressions. Change the HTTP nodes directly; do not disable n8n's environment-access security setting. For existing n8n installations, configure `N8N_RESTRICT_FILE_ACCESS_TO` appropriately for your allowed directories rather than replacing unrelated existing configuration.

## Verification

Run the included offline contract tests with Node.js 20 or newer:

```sh
node --test tests/digest.test.cjs
```

The tests exercise the embedded JavaScript, request payload and workflow wiring using synthetic RSS/model responses. No credentials, paid API calls, Docker or running n8n/Ollama instance are required. They are not a substitute for the manual live integration test above.

Invalid/empty feed or incomplete/empty model response stops the workflow before writing the note. The model output is untrusted Markdown; review it before following links or recommendations.

References: [Ollama Generate API](https://docs.ollama.com/api/generate), [n8n file access](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.readwritefile/), [n8n security configuration](https://docs.n8n.io/hosting/configuration/environment-variables/security/).
