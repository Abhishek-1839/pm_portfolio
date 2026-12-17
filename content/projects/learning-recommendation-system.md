## The brief

Act as the product manager at an online education platform and design a personalised course recommendation system for three groups: learners, instructors and platform admins. The business targets were **+25% engagement, +30% course completion and +20% satisfaction**.

## How each target is addressed

| Target | Main driver |
|---|---|
| Engagement +25% | A short onboarding and micro-learning, so the feed is relevant from the first login |
| Completion +30% | Prerequisite linking and drop-off analytics, so learners are not given material that is too hard too early |
| Satisfaction +20% | Respecting learners' time: skipping modules they already know |

## Two phases, so the risky part comes later

**Phase 1, the MVP.** Prove the value before building heavy machine learning.

- A three-question onboarding (goal, time, level), which trades detail for a smaller drop-off at sign-up
- A simple feed with "Continue learning" and "Trending in your field"
- Creator analytics, so instructors can see where learners drop off and fix it themselves
- Admin tools to pin flagship courses and A/B test simple rules
- Recommendations calculated overnight and served from a cache, aiming for a feed under 150 ms
- A "trending" fallback for new users who skip onboarding

**Phase 2, the real-time engine.**

- Adaptive pathways that skip introductory modules after a high pre-assessment score
- Automatic skill tags from lecture transcripts, so instructors do not tag by hand
- An admin setting to mix in cross-topic courses, to avoid a narrow filter bubble
- Event streaming and a two-tower model that reads learner behaviour in near real time

## System design

The recommendation engine sits apart from the core platform, so heavy model training can never slow video streaming or login.

- **Client:** web and mobile apps behind an API gateway
- **Core services:** authentication, learner profiles and course metadata
- **Events:** learner activity flows into a streaming pipeline and a data lake for retraining
- **Engine:** the models produce recommendations, which a cache serves to the app
- **Outbound:** re-engagement messages go out when someone abandons a learning path

## Four trade-offs and my calls

| Conflict | Decision |
|---|---|
| Deep personalisation vs speed | Speed first: a cached shortlist, then a light final ranking, with a sub-200 ms target |
| Showing what users already like vs new topics | 85/15 in the MVP, then adjust by context later |
| Asking questions vs watching behaviour | A 15-second questionnaire at sign-up, then learn the rest from behaviour |
| Real-time cost vs batch | Batch for the main feed; real-time only for rescues, such as suggesting a refresher after three failed quizzes |

## Privacy and trust

Behaviour data is separated from personal details, and models learn from hashed IDs. Account deletion removes profile data and the person's influence on the next model update. Raw activity is kept for 30 days and then summarised. Bias checks run weekly so creators are not unfairly suppressed.

## How I would know it worked

- Recommendation-to-action rate: learners who start a course from their personalised feed
- Session-length variance, as a sign of uninterrupted learning
- Time to first value: from finishing onboarding to 15 minutes of content watched

## Where it could go next

A conversational learning assistant, an enterprise version connected to HR systems, and a map from courses to industry certifications with study timelines.

> A design exercise. Nothing here was built or tested with real learners, and the targets are goals, not results.
