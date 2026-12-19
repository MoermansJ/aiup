# AIUP

## Description

A lightweight AIUP routine template: a feature skill, a status hook, and reference skills archived from the AI Unified Process marketplace.

## How to use

1. Copy this folder as the starting point for a new project, or as a sidecar `<project>-aiup` folder next to an existing code repository, and start your Claude Code session from here, so the skills under `.claude/` autoload.
2. Point prompts at the code repository's path explicitly — the routine, specs and hook live in this folder; the implementation can live anywhere.
3. Ask for a feature (e.g. "develop a feature called checkout") to trigger the `aiup-feature` skill. It walks through one document at a time, stopping for your review after each draft:
   - `docs/<feature>/requirements.md`
   - `docs/<feature>/use-cases.md`
   - `docs/<feature>/test-scenarios.md`
4. Approve each document yourself by changing its front matter `status: draft` to `status: approved` — the agent never approves its own work, unless explicitly instructed by the reviewer.
5. Once all three are approved, the agent implements one layer at a time (contract, service, persistence, presentation), stopping for review after each layer, then sets all three documents to `finished` once the scenarios pass.
6. A hook (`.claude/scripts/aiup-status/aiup-status.mjs`, registered in `.claude/settings.json`) reruns on every message and reports the current status, the next step, and any structural warnings, so the agent can't drift from the routine over a long conversation.
