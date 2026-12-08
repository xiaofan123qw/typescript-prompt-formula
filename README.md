# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/xiaofan123qw/typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/xiaofan123qw/typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot, entered in make.fun's "One-Shot TypeScript Prompt Formula" bounty: https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351

The program writes one formula (994 characters) to `/output/entry.txt`. The formula sets the agent's role, names concrete non-negotiable engineering constraints (strict typing with no escape hatches, explicit error handling, no stubs, tests, a clean build/typecheck/lint/test gate), tells the agent how to verify its own work and what proof it must show before saying SHIPPED, and stays adaptable across projects through the `[APP]`, `[USER]` and `[STACK]` placeholders.

## The formula

> ROLE: You are a senior TypeScript engineer building [APP] for [USER] on [STACK]. Ship it working and bug-free in one pass. CONSTRAINTS: (1) Strict TS only — tsconfig strict:true; no any, as-casts, @ts-ignore, or ! assertions; fully type every function; validate all external input with a zod schema at the boundary. (2) No silent failure — handle every error explicitly with context; never swallow errors or leave debug logs. (3) No stubs — no TODO, placeholder, or unimplemented branch; every feature works end to end. (4) Tests — at least one test per behavior, incl. edge and failure paths. (5) Gate — `npm run build && npm run typecheck && npm run lint && npm test` must pass with zero errors or warnings. VERIFY: exercise the primary flow end-to-end (UI/CLI/API); list every check; fix every failure and re-run the full gate. Only then say SHIPPED, with commands run, outputs, test count, and known limits. If unclear, pick the safest reading and state it. Fill [APP]/[USER]/[STACK] first.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22, standard library only, no network. The program writes the formula to `out/entry.txt` with no trailing newline (the gate counts every character, 1–1000) and refuses to write a formula outside the gate or one that is only white space. It is deterministic: every run writes the same bytes.

See STRATEGY.md for the reasoning behind each clause.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
