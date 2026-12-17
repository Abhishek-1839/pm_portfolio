## The task

Act as the product manager for Zomato's food delivery in Tier-1 cities, and improve engagement and retention across the whole journey: discovery, order and delivery. The work has three parts: find where users drop off, understand who stops coming back, and decide how to measure each fix.

## Part 1: where the funnel leaks

I mapped seven stages, from app open to order delivered, and wrote one testable hypothesis for each.

| Stage | Likely drop-off | What I would test |
|---|---|---|
| App open | Generic home screen, nothing new to see | A "for you right now" strip using time of day, weather and past orders |
| Restaurant discovery | Too many choices, weak filters | A "decide for me" filter that narrows results to 3–5 options |
| Menu view | Long menus, no cues on what is popular | Bestseller tags and photos at the top of the menu |
| Cart | Minimum order not met, comparing restaurants | A live "₹X away from free delivery" nudge with a smart add-on |
| Checkout | Fee and ETA shock at the last step | Show delivery fee and ETA earlier, at the cart |
| Order placed | Cancellations after payment when an item is out of stock | Real-time restaurant inventory sync |
| Order delivered | Delays, missing items, unreliable tracking | Tighter ETA bands with proactive delay alerts |

The funnel shape in the deck (100% at app open down to 16% delivered) is illustrative, not measured data. I used it to decide where to look first: discovery to cart, and cart to checkout.

## Part 2: who stops ordering, and why

| Cohort | Retention problem | What I would test |
|---|---|---|
| New vs repeat users | New users stop after one order, before a habit forms | A second-order offer that expires after 5 days |
| High vs low frequency | Low-frequency users have no casual trigger to order | A one-tap "quick reorder" shown at lunch and dinner |
| Discount-driven vs full-price | Discount-driven users go quiet when coupons end | Move them to a free-delivery pass instead of one-off coupons |

## Part 3: one North Star, a ladder for every fix

The North Star is **weekly ordering users**: people placing at least one completed order a week. It reflects both funnel health and repeat behaviour in a single number.

Each of the ten solutions has its own ladder that leads up to it. For example, for cart nudges:

1. **Input:** number of nudges shown
2. **Leading indicator:** cart abandonment rate
3. **Output:** cart-to-checkout conversion
4. **Lagging indicator:** average order value over 30 days

## What goes first

I ranked the ten solutions by impact against effort and phased them:

- **Weeks 0–6, quick wins:** bestseller tags, cart nudges, transparent fee and ETA
- **Weeks 6–12, habit builders:** personalised home screen, quick reorder, new-user second-order offer
- **Week 12 onwards, structural bets:** inventory sync, ETA accuracy with alerts, loyalty pass

> A course assignment based on public knowledge of the product. It is not affiliated with Zomato, and the funnel and retention curves are illustrative, not Zomato data.
