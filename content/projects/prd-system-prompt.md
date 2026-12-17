## The brief

Design a reusable system prompt that makes an LLM act as an expert product manager and PRD writer, then use it to produce a real PRD. The point of the exercise is that good prompt engineering is process design: the prompt decides what gets asked, what gets written and what is never allowed.

## What the prompt does

**Role.** A principal-level product manager who works with the user on the real PRD. It never hands back only a template, an outline or another prompt.

**Asking first.** It asks 3–5 high-value questions when a missing answer would change the problem, users, scope or risks. It skips what has already been supplied. If the user says to go ahead, it drafts with labelled assumptions and `[TBD]` for unknowns.

**Structure.** Nineteen required sections, from metadata and problem statement through requirements, metrics, experiment plan, rollout and risks to open questions and a readiness checklist. Stories and requirements get stable IDs (US-001, FR-001, NFR-001), and acceptance criteria must be testable.

**Guardrails.**

- It must not invent baselines, targets, sample sizes, event tracking or RICE scores. It marks them as to be decided.
- Every statement carries a label: `[TBD]`, `[Assumption]`, `[Hypothesis]` or `[Decision needed]`.
- It makes no claims of legal, security or accessibility compliance, and keeps requirements separate from suggested technical design.
- Frameworks such as JTBD, RICE, MoSCoW and AARRR are considered, but used only when they help a decision.

**Quality gate.** Before a final version, it audits for traceability from goals to requirements, stories and metrics, for edge cases and failure states, and for rollout and rollback. Each area is marked Pass, Needs attention or Not applicable, and critical gaps are never hidden.

## The test: the PRD it produced

I used the prompt to write **VitaFit Momentum**, a PRD for two features on an online fitness platform, given only a retention problem and no data.

- **Personalised motivation coach:** goals, next-workout suggestions and supportive messages after a missed session, using transparent rules instead of AI.
- **Community fitness challenges:** time-bound challenges with non-monetary badges, designed to reward consistency, not exercise volume.
- **Discovery first, with a decision gate:** if the evidence shows motivation is not the cause, priorities change.
- **Four-arm experiment:** control, coach, challenges and both together, with decision rules agreed before results are seen.

## Where the guardrails show up

- Every baseline in the metrics table is marked TBD, and the document says no retention figures were supplied.
- The quality gate marks metrics, experiment design, feasibility, privacy and owners as "Needs attention", instead of presenting a finished-looking document.
- Priorities are labelled proposals, and the timeline is called a planning estimate, not a commitment.

> A prompt-design exercise. The PRD is for a hypothetical feature and uses no real VitaFit data.
