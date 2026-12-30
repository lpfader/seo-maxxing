# seo-maxxing

A checklist for getting the most out of a site's SEO, by hand or with a coding agent.

- [CHECKLIST.md](CHECKLIST.md): the checklist, in priority order
- [AGENTS.md](AGENTS.md): how an agent should run it

## Use it in herdr

Open a terminal in this folder in herdr and start an agent with the site to audit:

```
claude "Audit https://example.com with the checklist"
```

Results go in `audits/<domain>.md`. Then ask for fixes by ID, for example "fix C8 and O1".

Codex reads the same instructions: use `codex` instead of `claude`.

## Use it by hand

Copy `CHECKLIST.md` to `audits/<domain>.md` and tick items as they pass.

Audits are ignored by Git, because they list a site's weak spots and this repo is public.
