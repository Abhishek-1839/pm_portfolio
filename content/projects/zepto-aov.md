## The task

Zepto's orders keep growing, but baskets stay small. Many shoppers place small, urgent orders, stop adding items once they hit the free-delivery threshold, and reorder the same familiar items. Our job was to find out why, and to propose and rank ways to raise average order value (AOV) without damaging what makes Zepto work.

## Research

We ran a **12-question survey with 12 respondents** and combined it with secondary research: company disclosures, a 2026 academic study of dark patterns in Indian quick commerce, and general e-commerce research. Twelve people is a pilot, so we treated the figures as directional.

| What we asked | What we found |
|---|---|
| Why did you order? | 75% ran out of something urgently. Only 8% planned ahead |
| Typical basket | 58% order ₹150–300 |
| Free-delivery threshold | 92% have added items just to reach it |
| After reaching it | 58% stop and check out straight away |
| Why not try new categories? | Quality trust (50%), price (42%), not knowing what is available (33%) |

## Four shopper segments

| Segment | Behaviour | Effect on AOV |
|---|---|---|
| Urgent top-up shoppers | Order what they ran out of, one to three items | The main driver of low AOV |
| Threshold chasers | Add items to hit a threshold, then stop | Spend is capped at the threshold |
| Habitual reorder loyalists | Buy the same items, wary of new ones | Narrow range keeps baskets small |
| Planned, higher-value stockers | Fewer, larger, multi-category orders | Healthy AOV: the model for the others |

## Where basket growth breaks

- **Home page:** shoppers skip curated widgets and go straight to search.
- **Search:** it rewards exact matches, so nothing suggests an adjacent item.
- **Cart:** the free-delivery bar acts as a finish line, so shoppers stop once it is full.
- **Checkout:** "delivering in 10 minutes" creates urgency that discourages going back to add anything.

Underneath these sit four root causes: delivery so fast and cheap that three small orders cost nothing, separate category silos, a threshold that works as a ceiling, and static "frequently bought together" suggestions.

**Problem statement.** Shoppers stop adding items once they cross the free-delivery threshold, because the progress bar turns it into a final win. That puts an artificial cap on AOV.

**How might we** turn urgency-only, threshold-capped trips into multi-category baskets, without leaning on deeper discounts and without slowing the urgent checkout that is Zepto's core promise?

## Five solutions

| Solution | What it does | Targets |
|---|---|---|
| Contextual cart complements | 3–5 ranked add-ons based on the cart, time, weather and stock | The cart "finish line" |
| Smart replenishment | A pre-filled refill list predicted from order history, easy to untick | Urgent top-ups |
| Mission bundles | One-tap, editable bundles such as "Breakfast" or "Guests in 30 min" | Category silos |
| Savings ladder | Several visible reward tiers instead of one threshold | The threshold ceiling |
| Cross-category discovery | One adjacent category per session, with a trust signal | Habitual reorderers |

We set design rules too: be relevant, transparent, editable, available in stock and fast. We ruled out hidden fees, auto-added items, fake scarcity and trading repeat purchases for a one-order lift.

## Prioritising with RICE

| Initiative | Reach | Impact | Confidence | Effort (person-months) | RICE |
|---|---|---|---|---|---|
| Cart complements | 8 | 2.0 | 85% | 3 | 4.53 |
| Smart replenishment | 6 | 2.5 | 75% | 4 | 2.81 |
| Mission bundles | 5 | 3.0 | 75% | 5 | 2.25 |
| Savings ladder | 8 | 1.5 | 70% | 5 | 1.68 |
| Cross-category discovery | 7 | 1.5 | 60% | 6 | 1.05 |

**Decision.** Ship cart complements first: the highest score and confidence, the least effort, and it builds on a cart that already exists. Run mission bundles in parallel as a higher-upside track, because it has the biggest modelled lift per order. The savings ladder waits for finance sign-off on margin.

## How we would measure it

- **Primary:** AOV, items per order, incremental gross margin and attach rate
- **Guardrails:** conversion, 30-day repeat orders, delivery on-time rate, refunds and recommendation dismissals
- **Test:** a four-week experiment with a 50/50 A/B split, and a rule to scale only if AOV and margin rise while conversion and repeat orders stay within agreed bounds

> A group course assignment, based on a 12-person survey and public sources. It is not affiliated with Zepto. The sizing, reach and RICE inputs are team estimates, not Zepto data.
