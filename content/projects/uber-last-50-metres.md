## The brief

After a rider confirms an Uber, the hard part begins: where to stand, whether the driver will find them, and when to move. In malls, airports and office complexes this often turns into calls, waiting and cancellations. The task was to evaluate the opportunity and plan how to understand the problem **before** proposing solutions, using market research, competitor analysis and user interviews.

## Splitting one problem into three

"Pickup confusion" is really three problems that need different fixes.

| Sub-problem | Rider's question | What fails |
|---|---|---|
| Spatial | Where should I stand? | The pickup point is wrong or ambiguous for the venue |
| Positional | Will the driver find me? | Neither side can trust where the other is on the map |
| Temporal | Should I move now? | Rider and driver arrive at different times |

## What Uber has already shipped

I catalogued what already exists before proposing anything: suggested pickup points, pickup correction, side-of-street guidance, pickup notes, quick messages, Spotlight, vehicle ID, airport PIN matching and venue partnerships. Uber also tried a beacon device and withdrew it.

Nearly all of it targets the **spatial** problem. Friction persists anyway, so the leftover failure is probably positional or temporal, which is the part the current features don't cover.

## What the interviews showed

I interviewed 18 people by phone call and treated the results as directional. The eight themes:

- Riders don't trust the position shown: the car marker looks frozen, then jumps.
- Drivers are seen sitting still for minutes after accepting.
- In crowded places, riders don't know where to stand.
- Flat maps don't help in malls and towers.
- Drivers juggle navigation and calls while driving.
- A driver cancelling en route silently resets the ETA.
- Checking plates on moving cars is slow and stressful.
- GPS puts the rider on the road while they're still inside looking for an exit.

## Where I was careful

Interviewees explained a stationary driver as "wait-farming" or confusion. But riders can't see what happens inside the driver's app, and external Indian consumer surveys suggest many cancellations come after the driver sees the destination or payment type. So the brief tests the **economic** explanation first, using Uber's own cancellation data, before spending on field research. If most cancellations turn out to be about the fare, this is a marketplace-incentives problem, not a pickup one, and the work stops.

## Sizing without a false number

The model multiplies annual trips by the share in complex venues, the cancellation rate, the share caused by coordination failure, and the share a product could recover. It gives roughly **$31M to $394M a year**, a spread of about 13×. I treated that width as the finding: the most important unknown is how many cancellations come from coordination rather than economics, and no desk research can settle it.

## A research plan built to stop early

1. **Weeks 1–2, internal data.** Break cancellations down by reason, set baselines, and build a **Pickup Friction Index** that ranks venues by calls, chats, pin edits, walking distance, driver waiting and cancellations after acceptance.
2. **Weeks 3–4, qualitative.** Accompany real pickups at the highest-friction venues, ride along with drivers, and talk to both sides within two hours of a failed pickup.
3. **Weeks 5–6, cheap tests.** A manual "walk out now" cue with 40 riders at 5 venues, and a short-range radio test with 200 simulated approaches.

Stop rules are set in advance. If few cancellations are coordination-related, the work is handed to the marketplace team. If friction isn't concentrated in particular venues, venue partnerships are dropped. If riders follow the cue less than about 60% of the time, the timing idea is dead.

## Three ideas the research points to

| Idea | What it does | Why first |
|---|---|---|
| **Wait inside, walk out on cue** | Tells the rider when to head out, and shows the driver whether the rider is ready | Cheapest to test, works on every phone, and helps riders who can't easily walk or wait outside |
| **Hands-free driver coordination** | Reads rider messages aloud to the driver instead of asking them to look at a phone | The only idea backed by outside evidence on drivers using phones |
| **Radio proximity handshake** | Short-range phone-to-phone ranging for the last 30 metres, instead of GPS | A test costing under ₹50,000 either proves or kills it |

## The first experiment

Six weeks, five venues from the top tenth of the friction index, in one city. Venues, not riders, are randomised, because a driver's experience would otherwise leak between groups. The target is a 15% fall in coordination contacts per trip. Guardrails with set thresholds protect drivers and safety: driver wait time must not rise more than 5%, late cues must stay under 5%, median walking distance under 30 m, and any detectable rise in safety incidents means immediate rollback.

## Constraints that shaped the design

- Phone GPS is only accurate to about 5–10 metres in the open and worse indoors, so "better GPS" is not an answer.
- Drivers are contractors in most markets, so I chose detection and transparency over automatic penalties.
- Any radio approach needs rotating, trip-only identifiers, because a permanent one could be used to stalk someone.
- Riders with mobility needs must never be told to walk to a different spot.

> A course assignment based on public sources and 18 interviews. It is not affiliated with Uber, and the sizing and test figures are modelled assumptions, not Uber data.
