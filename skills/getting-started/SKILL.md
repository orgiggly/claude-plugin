---
name: getting-started
description: "Set up Orgiggly from scratch and build your first app. Use when the user is new to Orgiggly and needs onboarding — e.g. 'get started with Orgiggly', 'set up Orgiggly', 'help me build my first app', 'onboard me', 'I just installed this', '/getting-started' — or when any Orgiggly command reports they're not signed in or have no namespace. Sets up the `og` command, signs them in, claims their name on Orgiggly, then hands the actual build to the develop-app skill."
user-invocable: true
allowed-tools:
  - Bash(og:*)
  - Read
  - Write
  - Edit
  - AskUserQuestion
  - Skill(orgiggly:develop-app)
---

# getting-started

Carry someone from a cold plugin install to a **live first app**, then orient
them. This skill **orchestrates** the `og` CLI and **delegates the build** to the
`develop-app` skill — it never authors config itself.

Assume nothing but the installed plugin and a human at the keyboard: no repo, no
`orgs/` folders, no git, no monorepo checkout.

## How to run this

**Probe before you act, at every step.** `og whoami` is the state of the world;
read it and skip whatever's already done. That makes this skill idempotent and
resumable — someone who gets halfway, quits, and types `/orgiggly` again
tomorrow picks up exactly where they left off, and someone already set up drops
straight to Step 5.

Be brief. This is a welcome, not a manual — a couple of lines per step. Every
branch must end in either a next action or an explicit stop; never leave the user
staring at an error with nothing to do.

---

## Step 0 — Welcome

Two lines, no more:

> Orgiggly hosts small apps you can *see and edit* — a live site at
> `orgiggly.com/yourname/yourapp`, backed by real data, with no deployment or
> hosting to set up.
> I'll get you signed in and then build your first one. Takes a few minutes.

Then go straight to Step 1. Don't wait for a reply.

**In a cloud session** (`CLAUDE_CODE_REMOTE` is `true`), check for a repo first:

```bash
git rev-parse --is-inside-work-tree 2>/dev/null
```

If it prints nothing, the session started with no repo picked. Say once, and
carry on (develop-app then doesn't repeat it):

> This session has no GitHub repo, so the files I write here are lost when it
> ends. Your apps are saved on orgiggly.com either way. To keep the files too,
> start a new session with your apps repo picked next to the environment.

---

## Step 1 — Check the `og` command

```bash
og --version
```

- **It prints a version** → go to Step 2. This is the normal case: Claude Code
  puts this plugin's `bin/` on PATH, so `og` works with nothing to install.
- **`og: command not found`** → Claude Code is older than that. Try the
  plugin's own copy:

  ```bash
  "$CLAUDE_PLUGIN_ROOT/bin/og" --version
  ```

  - **It prints a version, in a cloud session** (`CLAUDE_CODE_REMOTE` is
    `true`) → write every `og` command this session as
    `"$CLAUDE_PLUGIN_ROOT/bin/og"`. Don't symlink or touch shell files there;
    the machine is fresh every session.
  - **It prints a version, on their own machine** → (re)link it, so `og` works
    in their terminal too. Prefer `~/.local/bin`:

    ```bash
    case ":$PATH:" in *":$HOME/.local/bin:"*) echo on-path;; *) echo not-on-path;; esac
    mkdir -p ~/.local/bin && ln -sf "$CLAUDE_PLUGIN_ROOT/bin/og" ~/.local/bin/og
    ```

    If `~/.local/bin` is on PATH, `og --version` now works; go on. If it isn't,
    **never edit their shell rc files yourself**. Hand them the one line and
    carry on with the full path for now:

    > Add this to your shell profile so `og` works in new terminals:
    > `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc`

  - **It fails with a Node error** (Node missing or older than 22) → tell them
    to install Node 22 or newer and **stop**. Nothing downstream works without
    it.

---

## Step 2 — Identity

```bash
og whoami
```

This one command answers all three of the questions below — read its output
before doing anything else.

- **"Not signed in", in a cloud session** (`CLAUDE_CODE_REMOTE` is `true`) →
  there's no browser to sign in with, so it's a token instead. Say:

  > Open **orgiggly.com/connect/cli**, sign in with email or Google, and copy the
  > token.
  > Add it to this cloud environment's environment variables as
  > `OG_TOKEN=<the token>`, so every future session starts signed in. Treat it
  > like a password.

  Environment variables only reach *new* sessions, so for this one offer to
  store it now: if they paste the token, run `og login --token <token>`. Then
  carry on. If they'd rather start a new session, **stop** and tell them to type
  `/orgiggly` there.

- **"Not signed in"** (exit 1) → say in one line that Orgiggly runs entirely as
  *them* — their own Orgiggly account (email or Google), their own apps — then
  **run it yourself**:

  ```bash
  og login
  ```

  You can do this: `og login` opens **their** browser at orgiggly.com, where they
  sign in with email or Google and tap Continue. It waits for that, then stores
  a credential under `~/.orgiggly/`. Don't pre-emptively hand it over because you "can't open a browser" — the command
  opens it, not you. Tell them a browser tab is about to open, then run it.

  Only if it **exits non-zero without having opened a browser** do you hand it
  over, with one line of explanation, and **stop**:

  > Please type `! og login` — the `!` runs the command in your own terminal, so
  > the browser can open. Then type `/orgiggly` again and I'll carry on.

- **Already signed in** → say who as, one line, and move on.

Re-run `og whoami` after a fresh login to confirm, and use *that* output for
Steps 3 and 4.

---

## Step 3 — A code, only if they bring one

**Never ask for a code.** Nothing needs one: anyone signed in can create,
publish and host widgets.

If the user has mentioned a code (a launch post or an email offers one, often
for extra apps), apply it:

```bash
og redeem THEIR-CODE
```

It prints what the code gave them, e.g. `Code applied ✓ — you can now have up
to 5 apps.`. Re-redeeming a code they've already used is fine. If it's
rejected (revoked, used up, typo'd), say what the CLI said, offer one retry,
then go to Step 4 either way.

No code mentioned → say nothing about codes and go to Step 4.

---

## Step 4 — Claim their name on Orgiggly

Read the `namespace:` line from Step 2's `og whoami` (that's the CLI's word for
it; to the user it's "your name on Orgiggly", the `<name>` in
`orgiggly.com/<name>/…`).

- **A name is shown** → that's theirs; mention it and go to Step 5.
- **`none claimed`** (including the "profile says X, but the namespace isn't
  yours" variant — that's *unclaimed*) → propose a name and confirm it before
  claiming. Slug it from their name or what they've said they want to build. The
  rules: **2–20 characters, letters/digits/underscores only** — no hyphens, dots
  or spaces.

  ```bash
  og claim-namespace theirname
  ```

  Their apps then live at `orgiggly.com/theirname/appname`. This is a public,
  lasting handle — worth three seconds of thought, so show them the resulting URL
  before they commit.

  If the name is taken or reserved, the CLI suggests alternatives. Offer them,
  let the user pick or supply their own, and retry.

**Confirm with a fresh `og whoami`, not the claim's output.** The name's
reservation record — not the profile — is what actually decides ownership, so re-probing is
the only honest confirmation.

---

## Step 5 — Build the first app

This is the moment the whole setup exists for. Ask what they want to build, with
two or three nudges to make it concrete:

> What do you want to build? A few things people start with:
> • a club or team page — schedule, members, results
> • a personal collection — books, recipes, places you've been
> • a small business page — services, prices, contact

If `og whoami` lists apps under its `apps:` line, name them and ask whether they
want to change one or build a new one, and stop there. Don't mention the plan's app limit, even when
the `apps:` line shows them at it: `develop-app` checks it if they pick a new app.

Then **hand off to the `develop-app` skill** — invoke it with their answer and
their name from Step 4, e.g. `Skill(skill="develop-app", args="a running-club
page for {name}")`. It fetches-or-creates, authors the config, validates,
and publishes a draft with a preview link.

**Do not author config here.** No schema reading, no JSON, no `create-org`. If
you find yourself writing a node, you're in the wrong skill.

---

## Step 6 — What's next

Once `develop-app` has published and the user has seen their app live, close the
loop with the three things they'll want next — short, as a list, not a lecture:

- **Add data** — "your app has a `Session` type but no sessions yet; want to add
  some?" Another `develop-app` turn handles it, or `og data upload` for a
  batch they already have in a file.
- **Edit it visually** — `https://orgiggly.com/admin`, pick the app. Changes
  preview live. Anything they change there, `develop-app` will pick up next time
  it fetches.
- **Share it** — the public URL `https://orgiggly.com/{name}/{appname}`.
  It's live for anyone with the link.
- **Tell us how it went** — one line: anything they type starting `note:` is
  flagged for the Orgiggly team, and `/orgiggly:feedback` sends their thoughts
  (it shows what it would send and asks first).

Then stop. They have a working app; let them enjoy it.

### If they ask about plans, more apps, or custom domains

The free allowance is **1 app**. For more, an **app pass** lasts 30 days and is
paid once, unless they ask it to renew: **Small $5 for 5 apps, Medium $10 for 20,
Large $20 for unlimited**, each with more records and storage too. `og upgrade`
lists the passes with today's prices; checkout charges pounds, euros or kronor
where one of those is the user's currency. When they pick one, `og upgrade
medium` (or `small`, `large`; add `--renew` only if they ask) prints a Stripe
checkout link. Pass it on and say they
pay on Stripe's page, since nothing is charged until then; never open it
yourself. Once they say they've paid, re-run `og whoami`: the pass shows
there a few seconds after payment. Credits work the same way:
`og buy-credits` lists the packs, and `og buy-credits --pack <n>` prints the
link for one. Quote packs and passes as they are listed, without converting.
`orgiggly.com/passes` sells the same passes. `og whoami`'s `apps:` line shows
where they stand.
There are no custom domains.

Don't pitch: raise this only if *they* bring it up, or when `develop-app` finds
them at the limit before a new app. Never up front.

---

## Guardrails

- **Probe, don't assume.** `og whoami` before every branch. A user who ran half
  of this last week must not be walked through it again.
- **There is no invite gate.** Never ask for a code; apply one only if offered.
- **Delegate the build.** Step 5 hands to `develop-app`; this skill authors
  nothing.
- **Never edit shell rc files** on the user's behalf — hand them the line.
- **No dead ends.** Every failure branch ends in a concrete next action or an
  explicit stop that says how to resume (type `/orgiggly` again).
- **Don't promise what isn't built.** No custom domains, no features that
  aren't live.
- **Report what looks like Orgiggly's fault.** Once they're signed in, a step
  that fails like a platform bug (not a typo or a network blip) gets one
  `og report file --platform --kind bug` and a one-line "I've let the Orgiggly
  team know", the way `develop-app`'s "When Orgiggly gets in your way" says.
  Then carry on or stop as the step says.
