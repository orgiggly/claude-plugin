> **Some commands named here are the Orgiggly team's own tools and aren't in your `og`:** `og feature`, `og issues` and `og inbox`. They explain where things come from; `og --help` lists what you can run.

# Orgiggly Ubiquitous Language

This is our shared vocabulary — the small set of words that have specific meanings inside Orgiggly. If a word is in this glossary, it means we've agreed on what it refers to and we use it that way consistently. If you find yourself reaching for a synonym ("the agent", "the engine", "the wizard"), check here first — odds are we already have a canonical term, and using it makes everyone's life easier.

The idea comes from Eric Evans' *Domain-Driven Design* — a **ubiquitous language** is the deliberate practice of having the team and the code agree on what things are called. It's a small habit with outsized payoff: code, conversation, documentation, and AI assistants all stay in sync.

Forty-four terms, grouped into nine sections, plus a meta entry up front and a disambiguation block at the end.

---

## Meta

### Ubiquitous language

> The deliberate practice of having the team and the code agree on what things are called. This file is its canonical record.

Lifted from Eric Evans' *Domain-Driven Design*. The point isn't the glossary itself — it's that when "pointer", "validator", or "closing gate" mean the *same thing* in conversation, in commit messages, in tests, and in AI prompts, the whole system stays in sync. Synonyms cost us; canonical terms compound.

*How we say it:* "Push that into the ubiquitous language." • "We don't have a canonical term for that yet — add it."

*Anchor:* `docs/GLOSSARY.md`

---

## 1. Platform

### Org

> A complete published mini-application owned by a creator under a namespace.

An org bundles an app config, plugins, object types, object instances, and (optionally) user-scoped or variant-scoped data. Orgs live at URL `{namespace}/{orgName}` and are addressable as a `qualifiedOrgId`.

*How we say it:* "Let's publish a new org under `dave/`." • "The mock orgs are showcases."

*Anchor:* `packages/firebase-admin/src/services/orgService.ts`

### Namespace

> A global, lowercase-canonicalized username slot that reserves a URL prefix and maps it to a uid.

Namespaces are the authoritative source of truth for usernames. Reads/writes go through `namespacePath(name)` — never built by hand. Aliases like `StoryLingo` / `storylingo` are the same slot.

*How we say it:* "Reserve the `dave` namespace." • "Mock orgs live under the `mock/` namespace."

*Anchor:* `packages/firebase-admin/src/services/namespaceService.ts`

### qualifiedOrgId

> The composite identifier `{namespace}/{orgName}` used in URLs, Storage paths, and CLI args.

Never includes a domain. Always lowercase namespace, original-case orgName.

*How we say it:* "Pass the qualifiedOrgId `mock/wang` to `fetch-org`."

*Anchor:* `packages/shared/src/utils/orgLogo.ts`

### Admin app

> The authenticated `/admin` sub-app where creators design, edit, and publish their orgs.

Always capitalized "Admin" when referring to the app itself, so it's distinct from generic admins/admin users.

*How we say it:* "I'll fix it in the Admin app." • "That's an Admin-only screen."

*Anchor:* `apps/web/src/apps/admin/`

### Site app

> The public-facing `/` sub-app that renders a published org's config for end users.

Read-only consumption of `appConfig`. User-scoped form submissions and data are still possible, but the structure is fixed by the published config.

*How we say it:* "The Site app is where visitors land." • "That bug only shows on the Site app, not Admin."

*Anchor:* `apps/web/src/apps/site/`

### Legacy

> A node type or property that is frozen: it still renders, decodes and round-trips, but nothing new writes it.

Marked with a `legacy: { since, use }` block in `nodeModel.json`, where `use` names the replacement. The org-gen agent recognises a legacy node in an org it is editing but never writes one, and the closing gate reports it as a warning, never an error (the `legacy-node` / `legacy-prop` kinds, #2741). Removing it is a separate, later decision; the status carries no removal date. "Deprecated" means the same thing; mirror it back as "legacy". First marked: the `form` node, `submitObjectType`, and the `isList` / `multiline` field props (#2737).

*How we say it:* "`form` is legacy, so write the inputs on a screen and save them with `publishData`." • "That org still has a legacy `submitObjectType`, which is fine; it still works."

*Anchor:* `packages/shared/src/scripts/codegen/nodeModel.json` (the `legacy` key), `LEGACY_NODES` in `packages/shared/src/validation/generated/nodeRegistry.generated.ts`

---

### Pass / Entitlement

> A **pass** is 30 days of a bigger allowance (more apps, records per app and storage), bought once; an **entitlement** is the allowance a user has right now.

- **Pass** — Small, Medium or Large (`PASS_IDS`), priced and sized in `config/passes` (`DEFAULT_PASSES_SETTINGS` when unset), stored at `users/{uid}/pass` by the admin SDK only. It renews only if the buyer ticks the box (a Stripe subscription behind it); otherwise it simply ends. A bigger pass bought mid-pass replaces it with credit for the unused days; another month of a pass that isn't renewing queues after it. Sold on `orgiggly.com/passes` (the house app `mock/passes`), by `og upgrade` and by the connector's `upgrade` tool. In copy never "plan" or "subscription".
- **Entitlement** — `entitlementFor(...)`: apps, records per app and storage, with its `source`. An "unlimited" comp wins outright; otherwise the active pass's snapshot, else free; a numeric comp raises apps only. `canBuyMore` says whether any pass would add apps.

*How we say it:* "Jean's Small pass runs until 26 January." • "Upgrade to Medium: $5.83 after 25 days of credit."

*Anchor:* `packages/shared/src/entitlements/passes.ts`, `cloud-functions/src/passes.ts`, `orgs/mock/passes/`

## 2. Tree & addressing

### Pointer

> A dot-notation string key that addresses any node in an app tree, e.g. `contacts[0].name`.

Bracket indices appear on repeating nodes (each index is one iteration). Non-repeating nodes use plain dot paths. Canonical keys are the **shortest unique form** — `"name"`, not `"wizard.step1.name"`.

*How we say it:* "Update the value at pointer `contacts[0].name`." • "That selector takes a pointer key."

*Anchor:* `packages/shared/src/orgicore/types/appState.ts:60` (and `packages/shared/CLAUDE.md` for the full system)

### Scope

> The iteration context for a pointer — tracks which repeating node and which index the current location is inside.

A `Scope` carries `{key, node, index, parent?}`. Scopes chain through nested iterations. The scopeKey is what formula evaluation uses to resolve `$scopeKey`.

*How we say it:* "That formula runs in the `contacts[0]` scope." • "Scope-aware evaluation."

*Anchor:* `packages/shared/src/orgicore/types/appState.ts:53`

### Tree node

> A hierarchical, type-constrained, repeating data node (`TREE` node type).

Distinct from "the tree" (an app's overall structure). Tree nodes have `rootType`, `nodeTypes`, and allow nested children of declared types — e.g. groups containing contacts.

*How we say it:* "Wrap that in a tree node." • "Tree iterations are pointers like `t[0]`."

*Anchor:* `packages/shared/src/orgicore/types/constants.ts`

### AppDef

> The immutable design-time structure of an app — the `def` field on `AppState`.

What the builder API produces. What the published config encodes. Never mutated at runtime.

*How we say it:* "Add that field to the AppDef." • "AppDef vs AppInstance."

*Anchor:* `packages/shared/src/orgicore/types/appState.ts:41`

### AppInstance

> The mutable runtime state of an app: cursor, navStack, data, lengths.

The user's interactions accumulate here. Persisted to localStorage (and optionally Firebase) via a persistence key.

*How we say it:* "That value lives on the AppInstance." • "Reset the AppInstance for a fresh run."

*Anchor:* `packages/shared/src/orgicore/types/appState.ts:28`

### Output member

> A node that has a name in the **output object** — the plain object a form saves, a publish writes and the record editor reads (`selectRootOutputObject`).

A leaf (an input, a `variable`, a `content` block) is a member through its own value. A container's own value never is: its part of the output is built only from its children. A container is **transparent** (no member of its own; its children's members are flattened into its parent's — a screen, a non-repeating subsection, a folder), an **object** member (`isOwnScope`: children nested under its name) or a **list** member (`isRepeating`: one entry per row). So `compute` on a container is readable by name in formulas but never saved, and on a repeating node it creates no rows (#3041). Don't call this a "slot" — see the disambiguation entry.

*How we say it:* "Screens are transparent, so `answer1` sits at the top of the output object." • "Make it a `variable` so it becomes an output member."

*Anchor:* `packages/shared/src/orgicore/selectors/appstate/evaluation/createSelectOutput.ts`

---

## 3. Authoring & evaluation

### The core

> The `@orgiggly/shared` package — specifically `packages/shared/src/orgicore` — that powers both Admin and Site apps.

"The core" is shorthand for the framework that turns node trees into rendered, stateful UI. When we say "this lives in the core," we mean it's framework, not app code.

*How we say it:* "That selector belongs in the core, not the web app." • "The core handles rendering."

*Anchor:* `packages/shared/src/orgicore/`

### Builder

> The fluent API for declaring app structure as code: `b.app({ contacts: b.tree({...}) })`.

Object keys become node names; node names become pointer key segments. Builders are named after their model node: `b.app`, `b.screen`, `b.form`, `b.tree`, `b.subsection`, `b.textInput`, `b.numberInput`, `b.booleanInput`, `b.selectInput`, `b.temporalInput`, `b.fileInput`, `b.content`, `b.variable`, `b.flow`, `b.pluginLeaf`, etc. (generated from nodeModel.json; `b.list` and `b.record` are synthetic sugar for a master/detail repeating subsection).

*How we say it:* "Define it with the builder." • "Use `b.flow` to wrap those steps."

*Anchor:* `packages/shared/src/orgicore/builder/index.ts`

### Formula

> An `@`-prefixed [jsep](https://github.com/EricSmekens/jsep) expression evaluated at runtime against the current scope and `$data`.

Powers dynamic labels, computed values, conditional visibility, and WHERE clauses. Special variables: `$index`, `$parentIndex`, `$scopeKey`, `$state`, `$data`, `$speech`, `$variant`. Built-ins like `uniq(arr, field?)` are bound natively.

*How we say it:* "Wrap that label in a formula." • "Drop the `@` prefix when storing it."

*Anchor:* `packages/shared/src/orgicore/utils/evaluation/propDef.ts`

### Const node

> A named constant — `{ "type": "const", "name": "maxSeats", "value": 4 }`, any JSON value — read as a bare identifier from formulas and transition rules alike (#2317).

Never evaluated, never written, and never overridden by stored data, which is exactly what a `variable` cannot promise: a variable's `compute` is only a default. That makes it the way a transition rule reads a config value — the rules mirror stamps each rule's reachable consts beside its functions. Read it bare (`maxSeats`); `maxSeats()` is a closing-gate error. It replaces the old zero-arg `function` whose body was a literal.

*How we say it:* "Make the weights a const node, not a function." • "The rule can read it — it's a const."

*Anchor:* `packages/shared/src/scripts/codegen/nodeModel.json` (`const`), `cloud-functions/src/transition/rulesMirror.ts` (`extractConstNodes`)

### Selector

> A memoized [reselect](https://github.com/reduxjs/reselect)-based derivation from `AppState`.

"The selectors" (plural, with "the") refers to the whole family — `selectPointer`, `selectValue`, `selectChildPointers`, `selectOutput`, and the rest. Selectors do not mutate; they only derive.

*How we say it:* "The selectors compute that for free." • "Add a new selector to `propsSelectors.ts`."

*Anchor:* `packages/shared/src/orgicore/selectors/`

### Bulk action

> An atomic multi-dispatch reducer wrapper that groups several actions into one update.

Essential for avoiding React 18 batching race conditions. **`setCursor` must always be the last action in a bulk action.**

*How we say it:* "Wrap those three updates in a bulk action." • "That race is a missing bulk action."

*Anchor:* `packages/shared/src/orgicore/reducers/actions.ts`

### Validator

> The function `validateOrg(tree)` that runs structural, formula, reference, and rubric checks against an org config and returns `{ ok, errors[] }`.

Each finding has a **kind** (e.g. `duplicate-id`, `formula-syntax`, `empty-container`), a **severity** (`error` blocks publish and the closing gate; `warning` and `info` are surfaced but non-blocking), a path into the JSON tree, and an optional fix hint. Two known consumers today: the closing gate on AI generation, and the Admin app's pre-publish dialog (which also exposes a one-click "Repair duplicate IDs"). The CLI exposes it as `validate-org <file>` and `fetch-org --validate`.

*How we say it:* "Run that through the validator before publishing." • "The validator flagged duplicate IDs — repair them." • "Drop this as a warning so the validator doesn't block the publish."

*Anchor:* `packages/shared/src/validation/orgValidator.ts`

### Outline

> A JSX-style rendering of an org config (`orgOutline(tree, { level })`) at one of four detail levels — L0 skeleton, L1 structure, L2 detail, L3 lossless.

Node type is the tag, `name` an attribute, children nest: `<screen name="recipeBook">` reads as a sentence where the JSON does not. L1 is about a tenth of `config.json` and answers "what is this org and how is it put together". It is the **reading** format — for humans, for skills (`/develop-org` and `/init-org` read the outline and drill in with `--at`), and for the org-gen agent (`request_examples` returns an L2 outline) — and the structure-stage format for graph-edit generation. **JSON ops are the writing format** (settled by #2076/#2077, epic #2067). Every committed `orgs/**/config.json` has an `outline.txt` beside it, drift-guarded like any generated artifact.

*How we say it:* "Read the L1 outline before touching the config." • "Show me that screen at L3." • "The outline diff is ten lines; the JSON diff is three hundred."

*Anchor:* `packages/shared/src/orgicore/integration/transforms/outline/`, `docs/OUTLINE.md`, `og outline`

### Compile

> Turning a sparse L1/L2 outline into a config that passes the closing gate: `parseOutline` (lenient) then `compileOutline`, which regenerates ids, restores folded defaults and required fields, and records every fill.

Distinct from **parse**, which is mechanical and lossless at L3, and from the **closing gate**, which only judges. A compile's `fills` (`CompiledOrg.fills`, printed by `formatFill`) are a quality signal in their own right: a high placeholder count means the outline was thinner than the org it describes. Lives in `validation/`, not the outline module, because nothing under `orgicore/` may import the gate.

*How we say it:* "Compile the skeleton, then fill the screens." • "How many fills did that compile record?"

*Anchor:* `packages/shared/src/validation/compileOutline.ts`

---

## 4. Lifecycle & content

### Published config

> The frozen `appConfig` written to Firebase Storage at the canonical URL — what the Site app reads.

Immutable per publish; new publishes overwrite. Distinct from the local in-memory config Admin is editing.

*How we say it:* "Re-publish to get those changes live." • "The Site app only sees the published config."

*Anchor:* `packages/firebase-admin/src/services/orgService.ts`

### Draft config

> A mutable snapshot saved to Firebase under `orgiggly/orgs/{orgId}/apps/main/draft/` for later editing.

"Server draft" — distinct from "local draft" (the localStorage edits Admin makes between saves). Promoting a draft (`promote-draft`) publishes it and deletes it; a direct publish (`update-org` without `--draft`) leaves any server draft in place.

*How we say it:* "Save it as a draft, I'll come back to it tomorrow." • "Promote the draft to publish."

*Anchor:* `packages/firebase-admin/src/services/orgService.ts` (`saveDraft`, `fetchDraft`, `promoteDraft`)

### Beta

> An app flag (`orgiggly/orgs/{owner}/{app}/beta`, `true` or absent) meaning "no users to protect yet".

Every new app starts in beta, so the plugin agent puts a checked change live without a preview step and says so. `og set-org-meta <app> --beta off` removes the slot and brings the preview step back. Internal: never shown on the Site, and wishers never see the word.

*How we say it:* "It's still in beta, so go straight to live." • "Turn beta off once it has real users."

*Anchor:* `database.rules.json` (`beta`), `og set-org-meta --beta`

### Plugin

> A registered, parameterized leaf component (e.g. `FormulaInput`, `IconInput`, an HTML template plugin) embeddable in any tree.

Plugins are not orgs and not apps — they're reusable UI fragments declared once, used many times. Marketplace plugins are shareable across orgs.

*How we say it:* "Wrap that in a plugin." • "Publish it to the plugin marketplace."

*Anchor:* `apps/web/src/apps/defs.ts`

### Function library

> A versioned set of `function` and `const` nodes shared by several orgs, sourced in-repo at `libraries/<owner>/<slug>/library.json` and published to the marketplace beside plugins (#298).

Not resolved at publish or runtime — **vendored**: `og library sync` copies the pinned version into each consuming org's `config.json` as a **library folder**, so packs, the validator and every publish path see a complete config. A change is a new `version` (old snapshots under `versions/` are immutable); each consumer moves by re-pinning and re-syncing. Don't call it a plugin — it reuses the plugin record (`kind: "library"`) but renders nothing.

*How we say it:* "That helper belongs in the cardroom library." • "Bump the library and re-sync both orgs."

*Anchor:* `libraries/README.md`, `packages/cli/src/services/librarySync.ts`, `og library`

### Library folder

> The `folder` in an org's config that holds one vendored function library, stamped `library: { id, version, hash, omitted? }` by `og library sync`.

Owned by the CLI: never edit inside it. The closing gate re-hashes its children (`library-folder-drift`) and rejects a name defined both inside and outside it (`library-name-clash`). An org **overrides** a library member by defining its own outside the folder and re-syncing, which records the name in `omitted`.

*How we say it:* "Don't touch `lib-pokerengine` — it's a library folder." • "Define it locally and re-sync — it'll land in `omitted`."

*Anchor:* `packages/shared/src/validation/libraries.ts` (`libraryChildrenHash`)

### Feature

> A slice of an org (its types, screens, functions, plugins and seed records) cut into a bundle at `features/<owner>/<slug>/` and installed into other orgs. It has no root, users or home of its own.

Like a function library it is **vendored**: `og feature install` grafts a copy into one `feature-<slug>` folder per config section, renaming only what collides, and the host owns that copy. A manifest says what the feature `requires` from a host, what it `provides`, and its `params` and `seams`. Change one by cutting a new version (`og feature extract --bump`), not by editing a host's folder. Not an app, and not a plugin.

*How we say it:* "Install the calendar feature rather than generating one." • "Recipes is a feature; the home menu is shell."

*Anchor:* `docs/FEATURES.md`, `packages/shared/src/features/`, `og feature`

### Pin

> The stamp on a vendored folder that records which bundle and version it holds: `feature: { id, version, hash }` on a feature folder, `library: { id, version, hash }` on a library folder.

The `hash` is the content hash at install or sync time, so a later edit reads as **drift**: `og feature status` and the validator report it, and the admin designer shows a caution inside the folder. Hosts are found from their pins, never declared, which is how a feature pack knows where to run. A pin with no children, as `og feature extract --remove` leaves, marks where the feature goes back.

*How we say it:* "webberoonies pins calendar v3." • "Re-pin and re-sync."

*Anchor:* `featureRef` / `libraryRef` in `nodeModel.json`, `packages/shared/src/validation/features.ts`

### Slot / seam

> How two installed features cooperate. A **slot** is a zero-parameter `function` a feature provides for others to fill; a **seam** is another feature's function that fills it.

A list slot concatenates every contribution (calendar's `feed`); a value slot takes the first one or keeps its default (calendar's `pastEventScreen`). Install rewrites each slot's body from the pins (`weaveSeams`), so install order never matters, and a woven body is not drift. It is config-time wiring through formulas, not a runtime API.

*How we say it:* "Recipes fills calendar's `feed` slot through its `mealPlan` seam." • "Make that link a slot so calendar installs on its own."

*Anchor:* `packages/shared/src/features/seams.ts`, `docs/FEATURES.md` (Slots and seams)

### Flow

> A guided multi-step wizard container (`FLOW` node type). Each immediate child is implicitly a step.

State for a flow is cleared atomically on entry (via `pushCursor`-driven `clearSubtree`). Renders as an MUI Stepper with Back/Next navigation.

Inside a flow, the **flow steps** are async leaves that auto-run and auto-advance. Each is a **variant child** of the runtime `FLOW_STEP` type and is authored as its variant: `{ "type": "aiQuery" }`, `"fetchData"`, `"imageGeneration"`, `"publishData"`, `"script"`, … — the same one authoring rule that writes `appNode` variants as `tab` / `tabGroup` / `folder` (#2090). `designToAppDef` maps the authored type to the runtime `{ type: "flowStep", variant }` pair.

*How we say it:* "Build it as a flow." • "Add an aiQuery flow step before the publish step."

*Anchor:* `packages/shared/src/orgicore/types/constants.ts` (`FLOW`, `FLOW_STEP`), `apps/web/src/components/ui/flow/Flow.tsx`

### Object type / Object instance

> A user-defined data schema (object type) + the records that conform to it (object instances).

Object types live in the org config's top-level `objectTypes` slot — a sibling of `appConfig`, not inside it. Object instances live in the top-level `objectInstances` slot (for design-time seeded data) or in Storage data collections (for runtime user submissions). Every published instance carries framework-owned metadata the author never declares (`enums.recordMetaField` in `nodeModel.json`): an identity (`id`), an audit trail (`createdAt`, `createdBy`, `updatedAt`, `updatedBy`, plus Firebase-uid mirrors `createdByUid`/`updatedByUid` that push tokens key on) and system markers (`type`, the in-memory `_scope`, and the soft-delete tombstone `isDeleted`).

*How we say it:* "Add a `Book` object type." • "Each row is a `Book` instance."

*Anchor:* `packages/shared/src/orgicore/integration/metamodel/types.ts`

### Recipe

> A small published app under the `recipes/` namespace that exists to show one feature or pattern, and nothing else: a booking flow, a realtime turn rule, a feature install, a widget.

It is checked in at `orgs/recipes/<name>/` like every other org, and kept small enough to read whole at `og outline --level 2`. Recipes are public, and search flags them (`recipe: true`) and ranks them ×1.5, so `og search --recipes` is the first place to look for how something is done. Good `lab/` apps become recipes by being cloned and trimmed; `lab/` stays the sandbox and stays out of search. The owner is the Recipes user (see [Identities](#7-identities)).

Two other things share the word. Always say which:
- **A recipe** (this entry): a `recipes/<name>` app.
- **The `recipes` reference topic**: worked how-tos read with `og reference recipes <name>` (#2456), such as the ai-progress recipes.
- **The `mock/recipes` feature**: a recipe-book feature bundle that orgs install. It is a [feature](#feature), not a recipe.

*How we say it:* "Is there a recipe for a booking flow?" • "Promote that lab app to a recipe."

*Anchor:* `orgs/recipes/`, `og search --recipes`, `.claude/rules/org-development.md` → Recipes

---

## 5. AI generation

### The plugin agent

> Claude Code running the Orgiggly plugin, building an app for a plugin user from their own terminal.

The **main product focus**. New authoring features land for the plugin agent first, with the richest guidance (`og reference` topics, the plugin's skills). It reads the same docs as the in-app agent; nothing is hidden from either, but the plugin agent is the one we design for.

**The Orgiggly plugin** is the Claude Code plugin shipped from `plugin/`. Always say "the Orgiggly plugin", never bare "plugin" — that is the [marketplace component](#plugin).

*How we say it:* "The plugin agent should reach for the ai-progress recipes." • "Install the Orgiggly plugin first."

*Anchor:* `plugin/` (skills, commands, `reference/`)

### The in-app agent

> The multi-turn loop in `packages/shared/src/prompts/generate.ts` that drives org and plugin generation from the Admin app's "create an org".

Also called **the org-gen agent** — the two names are interchangeable, and older docs and rules use "org-gen agent" throughout. Short forms: **the generator**; in code comments, **the orchestrator**. All refer to the shared `generate()` function parameterized by a `GenerationSpec`.

It gets the simple path of a feature; the plugin agent gets the rich one. Not "the Orgiggly agent" — both agents are Orgiggly's.

**Critical: this is NOT "Claude" / "Claude Code".** Those refer to the dev assistant (the one writing this glossary with you). See the disambiguation block below.

*How we say it:* "The in-app agent called `search_images` three times." • "Did the generator hit the closing gate?"

*Anchor:* `packages/shared/src/prompts/generate.ts`, `packages/shared/src/prompts/generateOrg.ts`

### Turn

> One round-trip to the Anthropic API: either a `tool_use` (model asking for data) or a `result` (model done).

The org-gen agent runs a turn loop: send messages → receive tool_use → handle tool → append tool_result → send again, until the model emits a final result. A typical org generation takes 2–5 turns.

*How we say it:* "That took four turns." • "Turn 3 was the one that called `validate_partial`."

*Anchor:* `cloud-functions/src/generation.ts`, `packages/shared/src/prompts/generate.ts`

### Closing gate

> Post-result auto-validation. If the final org fails `validateOrg`, the orchestrator synthesizes a `validate_partial` tool_use/tool_result fix pair and re-invokes the model — up to 2 fix turns.

Lives in the shared orchestrator (not the cloud function), so it's reusable from browser, CLI, and any future server-side caller. Opt out per-call with `disableClosingGate: true`.

*How we say it:* "That's a closing-gate retry." • "We disabled the closing gate for the replay test."

*Anchor:* `packages/shared/src/prompts/generate.ts:186`, `packages/shared/src/validation/orgValidator.ts`

### Mock AI

> The dev/E2E deterministic-response harness gated by `isMockAI()`.

Enabled when `import.meta.env.DEV` is true *and* `sessionStorage.__e2e === "true"`. Used in Playwright E2E specs and local dev so generation runs never spend Anthropic budget. Distinct from `demoMode` and `demoSource`.

*How we say it:* "Run it under mock AI." • "isMockAI() short-circuits that effect."

*Anchor:* `apps/web/src/utils/firebase/firebase.ts:70`, `apps/web/e2e/helpers.ts`

### Demo mode

> The generation config knob (`demoMode: true`) that pins the model to Haiku and adds the `note_assumption` tool.

Used by the public `/demo` flow. It no longer disables `ask_user` — that is the separate `disableAskUser` knob, and the demo keeps questions on (it has a modal for them). Distinct from `demoSource: "demo"` (server-side tag that triggers `checkDemoGuards` + `checkDemoRateLimit` on the cloud function). Both can be set independently — e.g. inspired-from generation uses `demoMode: true` *without* `demoSource: "demo"` so free-form prompts aren't rejected.

*How we say it:* "Set demoMode but not demoSource for the inspired-from path."

*Anchor:* `packages/shared/src/prompts/generateOrg.ts`, `.claude/rules/shared-generation.md`

---

## 6. Test surfaces

### Unit tests

> Pure-logic Jest/Vitest tests in `packages/*/src/**/__tests__/` and `apps/web/src/**/*.test.ts`. No Firebase, no real HTTP, no browser.

The fastest tier. Run via `npm test --workspace=<pkg>`.

*How we say it:* "That belongs in the unit tests." • "Run the shared package unit tests."

*Anchor:* `packages/shared/src/__tests__/`, `apps/web/src/**/*.test.ts`

### Integration tests

> In-memory Firebase service-layer tests in `apps/web/src/integration/*.int.test.ts`.

Uses test helpers (`testHelpers.ts`) and identities (`test-uid-1`, `test-uid-2`). Wires real service code but against in-memory Firebase fakes. **NOT E2E**, and NOT the same as the dev-server-backed Playwright suite.

*How we say it:* "Add an integration test for that service." • "Run the integration tests." (= `npm run test:int --workspace=web-orgiggly`)

*Anchor:* `apps/web/src/integration/testHelpers.ts`

### Admin e2e tests

> Playwright tests against the local dev server's `/admin` app — `apps/web/e2e/*.spec.ts`.

Uses dev-only identities (`e2e-user-1`, `e2e-user-2`, etc.). Mock AI is enabled by default via `sessionStorage`. The default `npm run test:e2e` command runs these.

*How we say it:* "Add an Admin e2e for that." • "The Admin e2e tests are passing."

*Anchor:* `apps/web/e2e/`, `.claude/rules/e2e-tests.md`

### Site e2e tests

> Playwright tests for published Site apps — `apps/web/e2e/site/*.spec.ts`.

Read-only, no auth mocking. **Dual-mode** (feat/e2e-site-emulator): by default they run on the **Firebase emulator** against seeded org fixtures, via the `emulator-site` project inside `npm run test:e2e` (and therefore `npm run verify`) — no production traffic, no Google Analytics. The unconditionally-registered `site` project still runs the same specs against **real `orgiggly.com`** as an opt-in post-deploy canary via `npm run test:e2e:site --workspace=web-orgiggly` (hits GA — run sparingly). Each emulator-run spec calls `guardNoProdFirebase` so it provably makes zero prod Firebase requests. (The `worldcup2026` site spec is the one exception kept prod-only — that org is already emulator-covered by the richer `worldcup2026Site` spec.)

*How we say it:* "Site e2e flagged a regression on `mock/storylingo`."

*Anchor:* `apps/web/e2e/site/`, `.claude/rules/e2e-tests.md`

---

## 7. Identities

### Mock user / Lab user / E2E user

> The dev/test identity zoo defined in `apps/web/src/utils/firebase/auth/mock.ts`.

Four distinct purposes — qualify by which one:

- **Mock user** — `mock-user-123` / `mock@localhost.dev`. The single dev identity for manual local testing. "Sign in as Mock" on the localhost login page.
- **Lab user** — `lab-user-1` / `lab@localhost.dev`. The default identity for skill-created orgs under the `lab/` namespace.
- **Recipes user** — `recipes-user-1` / `recipes@localhost.dev`. Owns the `recipes/` namespace. It has no Firebase Auth account and no sign-in: the admin CLI publishes as it by passing its uid to `create-org` (the command is in `.claude/rules/org-development.md` → Recipes). Unlike the other three it is not in `ALLOWED_DEV_UIDS`, since nothing signs in as it.
- **E2E user** — `e2e-user-1` / `e2e-user-2` / `e2e-stripe-user`, etc. Isolated test identities, one per spec area, kept separate so test state doesn't leak across runs.

The Mock, Lab and E2E users are whitelisted in `cloud-functions/src/auth.ts` (`ALLOWED_DEV_UIDS`) and only work on the `orgiggly-dev` Firebase project.

*How we say it:* "Sign in as Mock and try it." • "Use the Lab user for skill orgs." • "That spec needs its own E2E user."

*Anchor:* `apps/web/src/utils/firebase/auth/mock.ts`

---

## 8. Realtime & transitions

### Transition engine

> The generic, RTDB-triggered Cloud Function (`realtimeTransition`) that evaluates author-declared transition rules and writes results back authoritatively — a server-side state machine over realtime collections.

One `onValueWritten` trigger spans all realtime types and orgs; the publish-time rules mirror gives it a cheap no-rules exit, and matching rules run inside a guarded transaction on the target record. It replaced the bespoke per-org rotation CF (`squigglyRotate`) in the #1146 cutover. Don't call it "the engine" bare — that collides with the org-gen agent's "orchestrator"; say "the transition engine".

*How we say it:* "Squiggly runs on the transition engine now." • "That rotation is a transition-engine rule, not a bespoke CF."

*Anchor:* `cloud-functions/src/transition/engine.ts`

### Transition rule

> An author-declared formula rule (`condition` → `next`) on a realtime collection, carried in the portable published config under `app.transitions`.

Watches writes to one realtime type (`watchType`) and, when `condition` holds against the live target, writes the full `next` state to a target record. Rules are formulas evaluated in a transition scope (`$record`/`$target`/`$records`/`$params`/`$now`) and are `promptHidden` — a human or Claude authors them, never the org-gen agent. Authoring pitfalls live in `.claude/rules/realtime-orgs.md`.

*How we say it:* "Add a transition rule that advances the round on submission." • "That's a transition rule — watch `Submission`, target `Game`."

*Anchor:* `cloud-functions/src/transition/evalRule.ts`, `packages/shared/src/scripts/codegen/nodeModel.json` (`transitionRule`)

### Rules mirror

> The publish-time RTDB projection of an org's transition rules that the transition engine reads for a cheap no-rules exit.

The `transitionRulesMirror` CF triggers on a config publish (`latestVersion`), extracts `app.transitions`, and writes `…/transitionRules/byWatchType/{type}` — deleting it when no enabled rule exists. The engine does one shallow read of this node per event, so a write to an unwatched type exits without ever loading the config.

*How we say it:* "The publish didn't take until the rules mirror was deployed." • "Check the org's rules-mirror node."

*Anchor:* `cloud-functions/src/transition/rulesMirror.ts`

---

## 9. Issue reports

### Issue report / Target org / Watcher / `issues` org

> An **issue report** (short: *report*) is one record a signed-in user files from the Site app's "Suggest a change…" menu (shown as "Report an issue…" until 2026-11-18), about one **target org**: something not working, or an idea. The **watcher** is the Claude Code session that picks reports up, and the **`issues` org** is where people see their status.

- **Issue report** — stored at `orgiggly/orgs/{owner}/{slug}/issueReports/{id}` with a screenshot and client context, addressed by its ref `{owner}/{slug}/{reportId}`. Its status runs `new → claimed → fixed-draft → published`, or `→ closed` from any state. Its optional **kind** is the chip the reporter picked, `problem` or `idea` (write-once; absent when they picked neither); an idea is an enhancement request, and the emails and `/issues` word its outcome as one. It is deliberately *not* called an "issue" (see the disambiguation below).
- **Review** — an issue report carrying an app owner's notes (`review.notes`, up to 20), written while walking their own app and sent as one report with one status. Each **note** is its own request, with an optional snippet and whole-screen picture; where it points is a hint, never an address. Offered to an app's owner and admins (**Review this app…** in its menu), but anyone signed in can file one, so it proves nothing about the sender. Not a *code review*.
- **Review guide** — the few cards that walk an owner through their first note, in their own app. Started by `?guide=review` on the app's address (`reviewGuideUrl`), and once per device by opening a review from the menu.
- **Target org** — the org a report is about. Its creator and `adminUids` are the report's owners: they can read it and move its status.
- **Watcher** — `og report watch` (it blocks until a `new` report exists, then exits), and by extension the session running `/watch-reports` around it. The watcher is the only thing that writes status.
- **`issues` org** — the read-only system org `mock/issues` (a house app), aliased to `orgiggly.com/issues` (`/issues/{owner}~{slug}` for one org).

*How we say it:* "Dave filed a report on webberoonies from his phone; the watcher claimed it." • "Track it on the issues org."

*Anchor:* `packages/shared/src/types/issueReport.ts`, `packages/cli/src/commands/report.ts`, `.claude/skills/watch-reports/SKILL.md`

### Resolution / Email updates

> A report's **resolution** is how it ended, beside its status; **email updates** is the reporter's choice to hear about it by email.

- **Resolution** — one of `fixed`, `wont-fix`, `duplicate`, `not-a-bug` (set when a report is closed or published), or `forwarded` (handed to Orgiggly's own issues app, set with any status). Written by an owner with `og report update --resolution`. Status says *where* a report is; resolution says *why it stopped*, and is what the reporter reads in plain words.
- **Email updates** — the pre-ticked "Email me updates" switch in the report dialog, stored as `emailUpdates` on the record. Write-once, like the reporter's other facts. It decides whether the reporter gets the filing and outcome emails (epic #3111).

*How we say it:* "Closed as a duplicate — the resolution says so." • "She left email updates on, so she'll hear when it's fixed."

*Anchor:* `packages/shared/src/types/issueReport.ts` (`ISSUE_REPORT_RESOLUTIONS`), `apps/web/src/apps/site/components/ReportIssueForm.tsx`

### Platform report

> A **platform report** is an issue report the plugin agent files on the `issues` org itself, about Orgiggly rather than about an app: a capability **gap**, **friction**, a **bug** in Orgiggly, or missing or wrong **docs** it met while building.

- Filed with `og report file --platform --kind <kind> --title <line>`, the body on stdin, redacted before it leaves the machine. It carries a `platform` block (`kind`, plus the model, the CLI and plugin versions, and the app being built) that the rules allow on `mock/issues` only.
- It has no screen, so its location says "Filed from the Claude Code plugin". Its filer gets no receipt email (Claude has already told them in the session), only the outcome.
- Not the same as a **forwarded** report, which is a person's report on an app that the watcher handed on (`og report forward`).

*How we say it:* "Claude couldn't sort a record tree, so it filed a platform report (a gap) and told the user in one line."

*Anchor:* `packages/shared/src/types/issueReport.ts` (`ISSUE_REPORT_PLATFORM_KINDS`), `packages/cli/src/services/issueReportService.ts` (`buildPlatformReport`)

### Wish / Wish owner / Wishes org

> A **wish** is an app idea someone without an app of their own posts on the **wishes org**; a builder takes it on and makes the app for them, in the wish owner's namespace.

- **Wish** — stored as an issue report on the wishes org carrying a write-once `wish` block (the six answers and the first name to credit), which only the `postWish` callable can write. It walks the ordinary report statuses: posted (`new`), accepted (`claimed`), ready to try (`fixed-draft`), live (`published`), or `closed`.
- **Wish owner** — the signed-in person who posted it (the report's `reporterUid`). Deliberately not bare "owner": a report's owners are the target org's creator and admins, and a wish owner is not an admin of their app unless it is handed over. In user-facing copy say "your wish" and "your app".
- **Wisher** — the wish owner, in everything people read (UI copy, emails, docs for builders). Code and these docs keep "wish owner". Since #3346 the wisher owns the app built for their wish from day one (`creatorUid`), so it counts against their plan.
- **Builder (of a wish)** — whoever builds an app for someone else, with Claude and the plugin. The app lives in the wisher's namespace (`jean/trainset`, #3619; apps made before that stay in their builder's); the builder is an admin and the app's `builderUid`. See **"builder"** below for the code sense.
- **Us / our builders** — the team that works the open queue, kept as a list (`wishTeam/{uid}`) that only Orgiggly changes. A wish one of them builds reads "built by us"; anyone else is named.
- **Named builder** — "someone you know": the one person a wisher picks to build their wish (#3347). The wisher sends them an **invite link**; the first signed-in account to open it sees the wish and says yes or no. On yes the wish record's `builderUid` names them, and that wish reaches their watch only, never the team's. The link's token lives in the locked `wishInvites/{id}`, never on the record.
- **Default team builder** — the one team account (`wishTeamDefault`, set by Orgiggly's admins) that takes a wish app nobody else builds: one its builder handed back, one its wisher took back ("Let us build it instead"), or one whose builder's account closed (#3348). It becomes the app's admin and `builderUid` at once; an admin can move an app to another team member later.
- **Hand back** — a builder giving a wish back (`og report hand-back`, `handBackWish`, #3348). A wish with no app returns to the open queue; a wish app stays where it is (its address never changes) and the default team builder takes it. The wisher is told by email.
- **Wishes org** — the system org `mock/wishes`, aliased to `orgiggly.com/wishes`: the public page (only words the builder wrote), the make-a-wish flow and the wish owner's own list.

*How we say it:* "Jean posted a wish; david accepted it and built it as `jean/choir-rota`." • "The wish owner tries the first version before it goes live."

*Anchor:* `packages/shared/src/types/wish.ts`, `cloud-functions/src/wishes.ts`, `orgs/mock/wishes/`

### House app / Dave's accounts

> A **house app** is an app Orgiggly makes and runs for itself, like a shop's house brand: the homepage and the pages the platform's own features live on.

- **House app** — one of the list `HOUSE_APPS` (`packages/shared/src/houseApps.ts`): `mock/orgiggly` (the homepage, `/`), `mock/issues` (`/issues`), `mock/wishes` (`/wishes`), `mock/passes` (`/passes`), `mock/help` (`/help`, how to change your app), `mock/owner` (owner dashboard), `mock/user` (every `/{username}` page), `mock/blog` (`/blog`), `dave/docs` (`/docs`), `dave/guides` (`/guides`), `dave/pitch` (`/pitch`). Membership is by the list, never by namespace: three live under `dave`, and most `mock/` orgs are showcase apps, not house apps. The **system orgs** (`mock/issues`, `mock/wishes`, `mock/user`: the callable-backed ones) are a subset.
- **Adding one** — "add /abc to house apps": read `orgiggly/namespace/abc` for the app the short address points at, and add an entry with that id and `alias: "abc"` (a small PR).
- **Dave's accounts** — `MY_ACCOUNTS` beside it, `dave` and `david`: the accounts whose apps are "your apps" in `og inbox`.

*How we say it:* "Add /abc to house apps." • "`dave/docs` is a house app, so its reports aren't in Your apps."

*Anchor:* `packages/shared/src/houseApps.ts`

### Inbox / Inbox buckets

> **`og inbox`** counts every open report on the platform (status `new`, `claimed` or `fixed-draft`), each in exactly one **inbox bucket**, and lists the `new` ones in Dave's buckets: what needs triage.

- **Buckets**, checked in this order: **Platform** (on `mock/issues`: platform reports and forwarded copies) → **Wish queue** (a wish on `mock/wishes`) → **House apps** → **Wishes you build** (the app's `builderUid` is one of Dave's accounts) → **Your apps** (owned by one of Dave's accounts, with no other builder) → **Other builders** (everything else, a count; `--others` lists them).
- A forwarded original (resolution `forwarded`) is not counted: its copy is, in Platform.
- **Needs triage** = `new`; **in hand** = `claimed` or `fixed-draft`; **asked** = in hand and waiting on the reporter's answers. A `new` report on an app of the Dave account the checkout's `og` isn't signed in as is marked `as <account>` and counted apart ("3 more on david's apps"): it's triaged signed in as that account.
- **Ready to close** = in hand, with at least one GitHub issue or PR naming the report and every one of them closed or merged: the work has shipped and only the closing note is left. `og inbox` counts these apart and lists them under their own heading; `/end-work` closes them as it merges, and `/triage-reports` closes what it missed.
- Each in-hand row listed (Ready to close by default, all of them with `--all` or `--bucket`) shows the GitHub issues and PRs whose body names it (`→ #3551 open`, `→ PR #3573 merged`, `→ no issue`).
- `/triage-reports` works the inbox; the wish queue stays with `/watch-reports`.

*How we say it:* "Platform's empty; two on your apps." • "That one's in Other builders, so it's Sam's to triage."

*Anchor:* `packages/cli/src/services/inboxService.ts`, `.claude/skills/triage-reports/SKILL.md`

---

## Disambiguation — words to qualify

Six words in our space are overloaded enough that bare usage is ambiguous. Always qualify them.

### "the agent"

**Bare "the agent" is retired** — there are two app-building agents, so always say which:

- **The plugin agent** — Claude Code + the Orgiggly plugin, in a plugin user's terminal. The main product focus. (Informally: "Claude org gen".)
- **The in-app agent** (= **the org-gen agent**) — the `generate()` loop behind the Admin app's "create an org". (Informally: "web org gen".)
- **"Claude" or "Claude Code" means the dev assistant** — the AI that pair-programs with the user on the platform itself. It is Claude Code too, but not running the Orgiggly plugin on a user's app; never call it "the agent".

> ✗ "The agent should get the recipes."
> ✓ "The plugin agent should get the recipes; the in-app agent keeps the simple path."
> ✓ "Claude should write that test."

### "mock"

Three different things:
- **Mock AI** — the `isMockAI()` dev/E2E harness for AI calls.
- **Mock user** — the `mock-user-123` dev identity.
- **Mock org** — a curated org under the `mock/` namespace (e.g. `mock/orgiggly`, `mock/wang`, `mock/blog`).

Always say which.

### "issue"

Two different things:
- **GitHub issue** — the engineering backlog (`gh issue`, `og issues`, epics and sub-tasks).
- **Issue report** — an in-app report about one org (`og report`, `orgiggly.com/issues`). It may be promoted to a GitHub issue later (phase 2), but it isn't one.

Say "report" for the in-app one.

### "demo"

Three different things:
- **The demo app** — the static `/demo` route in the web app.
- **Demo mode** — the `demoMode: true` generation config knob (Haiku + `note_assumption`).
- **demoSource** — the `demoSource: "demo"` server tag that triggers rate-limit + canonical-prompt guards.

Always say which.

### "builder"

Two different things:
- **The builder API** — the fluent `b.app({...})` declaration API (see **Builder**).
- **A builder (person)** — whoever accepts and builds a wish: one of our builders (on `wishTeam` and an admin of the wishes org, running the watcher), or later a wisher's named builder (#3347). "Builder alert email" uses this sense.

Say "the builder API" for the code.

### "slot"

Four different things — and none of them is "a node's place in the output object" (that is an **output member**):
- **Feature slot** — a zero-parameter `function` one feature provides for others to fill (see **Slot / seam**).
- **Iteration slot** — one index of a repeating node; the reducer's `insertSlot` / `INSERT_SLOT` adds one.
- **Span slots** — the parent's rows a `data.span` record covers.
- **Config-root slot** — a top-level section of an org config (`plugins`, `objectTypes`, …) as the outline prints it (`outline/slots.ts`, `docs/OUTLINE.md` "Slots").

Always say which.

### "private" / owner-only

Two different things, often wanted together:
- **Private app** — `authMode: "private"`: a visitor must sign in before any screen renders. Who may *open* the app.
- **Owner-only push** — `pushOwnerOnly: true` on the app node (#3448): only the app's creator and admins may turn on its notifications, so its pushes can carry what only they may see. Mirrored at publish to the admin-only `pushPolicy` node, which `registerPushToken` checks (`cloud-functions/src/pushPolicy.ts`). Who may *subscribe*.

Neither one makes an app's published data private. Say "private app" only for the sign-in gate.

---

## Maintenance

This file is the canonical reference. When the language shifts (we coin a new term, deprecate an old one, or land a disambiguation), update this file *first*, then propagate to:

- The blog post on `mock/blog` (if substantive enough to warrant a new post)
- Any rules under `.claude/rules/` that reference the deprecated term

Keep this file at ~30 terms. New terms have to earn their place — push area-specific vocabulary into `.claude/rules/*.md` instead.
