# Lazy Loading Optimization Report

Date: 19 May 2026

## Summary

This update focuses on deferring non-critical UI, media, and modals to reduce initial JavaScript and improve LCP without changing UI or behavior.

## Quantified Deferrals

### Below-the-fold sections (dynamic import + viewport rendering)

- Home route: 9 section types deferred
  - teamChallenges
  - executionStages
  - predictableWays
  - habits
  - programCircle
  - founderStory
  - confidentiality
  - pricing
  - testimonials
- /home route: same 9 section types deferred
- About page: 6 section types deferred
  - whereItComesFrom
  - leadershipExperience
  - whyIBuilt
  - designPhilosophy
  - whyLeadersUse
  - bottomBanner
- Overview page: 5 section types deferred
  - measuresHabits
  - whatLeadersReceive
  - threeStepProcess
  - leaderExperience
  - bottomBanner
- Pricing page: 3 section types deferred
  - twoWaysToUse
  - whatHappensAfter
  - strengthenExecution
- Contact page: FAQ section deferred

### Modals and heavy cards

- Band result modal bundle deferred until needed
- Pricing container inside modal deferred until open
- Assessment modal deferred until opened

### Footer interactive sections

- Mobile accordion and desktop links are loaded dynamically with lightweight fallbacks

## Media Optimization

### Videos

- Hero video preload now uses metadata/none to avoid eager downloads
- Offscreen videos and iframes load only after entering the viewport

### Images

- Only the first hero image uses priority
- Responsive sizes added for hero images

## Expected Impact

- Lower initial JS payload by deferring Swiper, testimonial, leadership, pricing, and FAQ bundles
- Reduced main-thread work during first paint thanks to content-visibility on deferred sections
- Faster LCP by prioritizing only the first hero image and delaying non-critical video loads

## Measurement Template (fill in after audit)

- Lighthouse LCP (before): TBD
- Lighthouse LCP (after): TBD
- Lighthouse TBT (before): TBD
- Lighthouse TBT (after): TBD
- First Load JS (before): TBD
- First Load JS (after): TBD

## Notes

All optimizations preserve SSR/App Router behavior, UI, animations, and business logic.
