# Strategy — One-Shot TypeScript Prompt Formula

## The constraint that shapes everything

The gate allows **1–1000 characters** of UTF-8 text. The judge (a senior staff engineer, pairwise) weighs, in order: (1) a reusable formula that ships a clean, zero-bug TypeScript app in one shot; (2) concrete constraints — strict typing with no escape hatches, explicit error handling, tests, a clean build and lint gate; (3) a verification loop with proof before "shipped"; (4) reusability across projects via placeholders/parameters/variants; (5) clarity and economy. The formula is 994 characters, so every clause has to serve at least two of those criteria at once — and the tie-break favours the smaller text, so nothing is padded.

## How each clause serves the brief

**Role and goal (criterion 1).** The formula opens by naming the agent's role ("senior TypeScript engineer") and the exact job ("Ship it working and bug-free in one pass"), so it reads as a paste-ready instruction, not advice about prompting. "Senior" sets the bar for judgement calls the formula cannot spell out.

**Concrete constraints (criterion 2).** Each constraint names the failure it forbids, not just the virtue it wants:
- Strict typing is enforced by an explicit ban list — `any`, `as`-casts, `@ts-ignore`, `!` assertions — because "strict typing" alone is easy to claim and hard to check; the ban list makes it auditable. Boundary validation via a schema (zod) is named because untyped input at the edge is where strict code usually leaks.
- "No silent failure" bans swallowing errors and leftover debug logs — the two most common ways AI-written code hides bugs.
- "No stubs" bans TODOs, placeholders and unimplemented branches — the classic one-shot failure where the app looks complete but a feature is hollow.
- Tests are specified per behavior *including edge and failure paths*, because happy-path-only tests are the other classic one-shot failure.
- The gate names the four commands (`npm run build && npm run typecheck && npm run lint && npm test`) and demands zero errors *or warnings* — warnings are where agents usually hide drift.

**Verification loop (criterion 3).** The agent must run the app end-to-end *as a user*, list every check, fix failures and re-run the full gate — a loop, not a single pass. It may only say SHIPPED with receipts: commands run, outputs, test count, known limits. "Known limits" matters: it forces honesty about what was not verified instead of a blanket claim of zero bugs. The unclear-requirement rule (pick the safest reading, state it) stops the agent stalling or guessing silently.

**Reusability (criterion 4).** `[APP]`, `[USER]`, `[STACK]` are the only project-specific slots, and the final line tells the developer to fill them before pasting — the formula is otherwise project-agnostic. No framework, feature or domain is named, so it works for any TypeScript app.

**Economy (criterion 5).** Four labelled sections (ROLE / CONSTRAINTS / VERIFY / fill-in line), numbered constraints, no sentence that does not change what the agent must do. 994 characters, 1004 bytes.
