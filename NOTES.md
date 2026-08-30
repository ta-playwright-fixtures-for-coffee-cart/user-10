# Advanced track notes

**Chosen items:** A (state / workflow fixtures) and C (automatic fixture).

**A — State fixtures.** `menuWithEspresso`, `cartReadyForPromo`, and `paidOrder` encode reusable app states so specs request the starting point they need instead of repeating `open` + `addCoffee` + checkout steps. Page objects still own UI clicks; fixtures only compose them into a known cart/order state. That keeps scenarios readable while avoiding fat `beforeEach` hooks that every test would inherit whether they need the setup or not.

**C — Automatic fixture.** `annotateTest` runs with `auto: true` for every test: it logs the title path and attaches a Playwright annotation. Trade-off vs an explicit fixture arg: auto fixtures always run (even for tests that only need data fixtures), which is ideal for cross-cutting concerns like tracing, but would be the wrong place for expensive or scenario-specific setup. Keeping cart seeding explicit (item A) and annotations automatic (item C) separates those concerns.
