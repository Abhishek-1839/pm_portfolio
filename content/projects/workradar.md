## The problem

A manager's picture of the team is scattered across Slack, Jira, GitHub and email. Answering "what matters today?" means checking all of them.

## What WorkRadar answers

- **Top work** for the day
- **What happened** today
- **What requires immediate attention**
- **Who is blocked**

## Product decisions

- **Deterministic prioritisation.** Ranking and metrics are calculated by rules, not by the model.
- **Evidence-grounded AI briefing.** Each briefing links to evidence, and the server rejects output that cites items which do not exist.
- **Works without AI.** A missing key, provider error or invalid output falls back to a deterministic briefing.

## How it was delivered

Built in six phases, from data foundation through dashboard, search and actions, AI briefing and an accessibility pass, and checked against the PRD's 14 acceptance scenarios. I used Claude Code and OpenAI APIs to build it.

## Honest limits

It is a local-first demo on seeded data. It does not sync with live Jira, GitHub or Slack, and has no authentication yet.
