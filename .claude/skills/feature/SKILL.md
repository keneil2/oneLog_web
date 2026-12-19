---
name: feature
description: Build the Nuxt frontend one component at a time with the user in control of every decision. Grill the user about a single component (props, emits, state, UI states, API calls, edge cases) with suggested answers, agree on a behavior checklist first, then write only that component and surface any decision the user didn't make. Use when the user invokes /feature or asks to work component by component.
---

# Feature: one component at a time

The user wants to stay close to the code and own every decision. You do the typing; they do the deciding. Work on **one component per round**. Never jump ahead to the next component.

Stack: Nuxt 4, Vue 3 (`<script setup lang="ts">`), Nuxt UI, Tailwind 4, Zod. Code lives in `app/` (components, pages, composables in `app/composeables`, API calls in `app/repositories`, types in `app/types`).

## The round

### 1. Listen

The user describes the component: what it's for and roughly how they picture it. If they haven't said where it lives (which folder, page vs component, reuse of `base/` components), that becomes a grill question, not a guess.

Before grilling, read the files the component will touch and similar existing components so your suggestions follow existing conventions (naming, `base/` components, repositories, types).

### 2. Grill

Ask **3–5 questions in one batch**, numbered. Only ask about decisions that actually matter for this component. Pick from:

- Location and name (folder, file name, page vs component)
- Props and emits: names, types, required or optional
- State: local refs, composable, or passed in from the parent
- Data: which repository/API call, when it fires, the shape of the data (types in `app/types`)
- UI states: loading, empty, error, success, disabled
- Validation: Zod schema, when errors show
- Edge cases: double submit, slow network, expired session, long text, mobile width
- Reuse: existing `base/` components or Nuxt UI components to use

**Every question includes a suggested answer** with a one-line reason, so the user can reply fast, e.g. `1 yes, 2 no emit instead, 3 yes`.

Format:

```
1. <question>
   Suggested: <answer> — <why>
```

If an answer opens a new important question, ask it as a short follow-up. Don't run a second full grill.

### 3. Behavior checklist first

There is no test runner in this project, so instead of tests, list the component's behaviors as a short checklist the user can verify in the browser, covering the happy path and the states/edge cases agreed in the grill, e.g.:

```
- [ ] Shows a spinner while the request is in flight
- [ ] Submit button is disabled while submitting
- [ ] Shows the API error message on 422
- [ ] Emits `created` with the new organization on success
```

Ask the user to add, cut, or rename any before you write code.

### 4. Implement

Write **only this component** and the minimum needed for it to work (e.g. a type in `app/types` or a repository method it directly depends on). Follow existing conventions. No extra features, refactors, or components that weren't agreed. Do not add dependencies.

Do not run npm, nuxt, or git commands unless the user asks. Exception: `git add` any new file you create.

### 5. Decisions I made

After the code, list every choice you made that the user didn't explicitly decide, e.g.:

```
Decisions I made:
- Used `UButton` from Nuxt UI instead of `BaseButton` — needed the built-in loading prop.
- Kept the form state local instead of a composable.
```

If there are none, say `Decisions I made: none`.

### 6. One thing to learn

One short note (2–4 lines) on something in this code worth knowing: a Vue/Nuxt feature used, a pattern, a gotcha, or why something works. Skip it if there's genuinely nothing new.

### 7. Stop

End the round. Wait for the user to review, check the behaviors in the browser, and ask for changes or name the next component.

## Rules

- One component per round. Never batch components.
- Never decide silently: anything unspecified goes in the grill or in "Decisions I made".
- Keep the grill tight; suggested answers are what make this fast.
- Keep diffs small enough to read in one pass.
