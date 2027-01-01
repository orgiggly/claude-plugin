# Orgiggly plugin — changelog

What changed for you in each release, newest first. After an update, Claude Code
shows the items since the version you last had.

## 0.80.0

- **An image step can redraw someone's own photo.** Point `imageSource` at an uploaded image (`"imageSource": "@photo"`) and say in the prompt what to change and what to keep, so a redesigned garden is still that garden. There's no need to describe the photo with an `aiQuery` first. It always uses Nano Banana 2 and keeps the photo's proportions, and the photo is sent to Google.
- **Forms keep a readable width on a wide window.** A screen that is just a form now sits in a 640px column, and inputs elsewhere stop at 640px, with nothing to set. For a different width, set `containerStyle: { "maxWidth": 760 }` on the screen, or `0` for the full window.
- **There's a help page to send an app's owner:** orgiggly.com/help explains both ways of asking for a change, with pictures.

## 0.79.0

- **The `realtime` reference says how to build a game's rules and its bots.** Write the rules as formulas, whatever the game's size. When nobody else can act between a bot's steps, play its whole turn in one write and let the page show the steps one at a time, which costs much less than a write per step. It has a worked example, and a way to keep the game going when a bot's turn fails.
- **You can show an app's owner how to review it.** Send them the app's address with `?guide=review` on the end, and short steps take them through their first note, signing them in on the way. It works only for the app's owner and admins.
- **A text input can say whether an Orgiggly username is free.** Set `check: "username"` and a note under the field says free or taken as people type. It only informs, and never stops the form being sent.

## 0.78.0

- **`/watch-reports` can run on a schedule.** Ask it to handle reports and wishes while you're away, and it shows you the prompt for a Claude Code scheduled task, filled in with your repo. You create the task yourself with `/schedule`. The prompt includes your standing approval for saving each app to `main`, so a run isn't stopped at that push waiting for you.
- **In a cloud session, `/watch-reports` saves each app to `main`** before letting it go, as building an app already did. The next session starts from `main`, so it now has every app's latest work. If the save is refused, it opens a pull request when `main` is protected, and otherwise says which branch holds the work.

## 0.77.0

- **`og upgrade` sells app passes instead of the monthly plan.** It lists three passes, each 30 days of more apps, records and storage, paid once: Small $5 for 5 apps, Medium $10 for 20, Large $20 for unlimited. `og upgrade small` (or `medium`, `large`) prints a Stripe checkout link; add `--renew` only if you want it to renew every 30 days. Already on a pass? Move to a bigger one the same way, with credit for the days left. orgiggly.com/passes sells the same passes.
- **New host function `openUrl(url)`** sends people to another address in the same tab: a payment page, another site, or a path here such as `/passes`. It works in content actions and a `callableButton`'s `onSuccessScript`, since it needs a tap.
- **`/watch-reports` handles an owner's review:** up to 20 short notes about an app, sent together as one report. `og report show` prints them numbered and saves each note's pictures. Claude does all the notes it can in one draft, and says what happened to each by its number.
- **A guest who signs in keeps their records and seats in a live app.** Their records move to their account, so store a player's uid as its own field.
- **Rule modules have a CPU budget:** all the calls one move makes share 1 second of CPU, on top of the 500 ms limit per call.

## 0.76.0

- **A `selectInput` can take several answers.** Set `variant: "multiple"` and people can pick as many options as they like: a dropdown with ticks, a type-to-filter box, or a list of checkboxes with `idiom: "radio"`. The input's value is a list, empty once cleared. Before, it drew a pick-one dropdown whatever you set.
- **The `realtime` reference explains `presence`:** how a live app shows who is here and who has gone away, what gets written and when, and how to remove a player who doesn't come back.
- **Going back returns you to where you were in a long list**, with the browser's Back button or an action that calls `back()`. A screen opened with `navigate()` starts at the top.
- **App tests accept `$variant` in `context`**, spelled the way your config reads it.

## 0.75.0

- **A button that calls the server can be greyed out until it's ready.** Set `disabled` on a `callableButton` to `true` or a formula, such as `@trim(wish) == ''`, and taps do nothing while it's true. Older copies of the app ignore it, so the call itself must still refuse bad input.
- **New formula `trim(text)`** strips spaces from both ends of a text, so a box holding only spaces counts as empty. Empty or missing text gives an empty text.
- **A resting app no longer uses one of your plan's slots.** Rest an app on your page (orgiggly.com/<your username>) to make room; nothing in it is lost. `og whoami` lists resting apps separately, and says you can do this when you reach your app limit.

## 0.74.0

- **With auto-accept on, `/watch-reports` holds fewer wishes for you.** It no longer stops because a wish was rated "talk first", or because a similar public app exists: it borrows what works from that app and builds the wisher their own. A wish sent with its spec is built from the spec, with no questions. It still holds a wish that needs something Orgiggly can't do, has no free app slot, or could put unsuitable words on the public page.

## 0.73.0

- **An app you build for a wish now lives in the wisher's namespace.** `og create-org … --for-wish <ref>` makes `jean/choir` rather than `you/choir`, and prints the id to use from then on. You're still its builder and an admin. Apps you've already built stay where they are. Older versions of the plugin can't create a wish's app any more, so update before you build one.
- **The claude.ai connector can change a wish app you build**, by its full id (`jean/choir`).

## 0.72.0

- **`og report show` says when a wish's owner swapped assumptions and then edited the spec by hand.** The swaps still show which lines started as our alternatives; the text is theirs, and `/watch-reports` builds to it.
- **Alternatives in a drafted spec keep everything the wish named.** An alternative only changes what the wish left open, so it never drops a picture, a privacy wish or a calculation the owner asked for.

## 0.71.0

- **A wish's owner can swap an assumption before sending.** Each assumption in the drafted spec can offer up to three alternatives; picking one swaps the line and sends the spec marked as tweaked. `og report show` lists each swap (`swapped: <ours> → <theirs>`), and `/watch-reports` builds to the swapped lines and checks they still fit together.

## 0.70.0

- **Builds follow the agreed spec.** Before sending a wish, its owner now reads a spec drafted from their words and sends it as it is, tweaks it by hand, or sends their own words instead. `og report show` prints what they agreed, and `/watch-reports` builds to it.

## 0.69.0

- **Builds follow the wish's heads-up.** Before sending a wish, its owner reads a heads-up: what the first version will do, what it leaves out and what was assumed. `/watch-reports` now builds to that, and tells them in one plain line wherever the app turned out different.
- **`og login` works with any Orgiggly account.** It opens orgiggly.com in your browser, where you sign in with email or Google. `og login --google` still signs in with Google directly.
- **`og check-draft` catches a red "Error in …" box** in place of an input or other part of the page, after each `--tap` step too.
- **A button that calls the server can say what it's waiting for.** Set `busyMessage` on a `callableButton` ("Reading your wish, this takes about 10 seconds") and it shows under the button while the call runs.
- **The validator says when a server button needs a newer app.** A config whose `callableButton` names a recently added call must set `minClientVersion` high enough, so someone on an old copy of the app gets an update instead of an error.
- **`data-seek` jumps a video to a time**, for chapter chips under a film in a Content node.
- **Cloud environments:** the README now walks through adding your repo to the environment, so you can build from the Claude app on your phone.

## 0.68.0

- **Widgets can listen to the microphone.** Declare `devices: ["microphone"]` on a sandboxed widget's plugin, set `minClientVersion` to 9, and call `startMicrophone()` from the widget. Orgiggly asks the person first, naming your app, then streams the sound into the widget through `onAudio`, and `onMicrophoneState` tells you when it's on, off or refused. Good for tuners, meters and anything that hears. `og reference widgets` has the details.

## 0.67.0

- **A wish app's owner pays its build bill before asking for changes.** Once billing is on, `og report update … --status claimed` refuses the owner's change request on a wish app whose bill is unpaid, and `/watch-reports` leaves it waiting and tells you, instead of building it for free. Bug reports from anyone else go ahead as before.

## 0.66.0

- **Scheduled builder runs.** Start the watcher as `/watch-reports drain` (add `auto-accept` to accept wishes that clearly fit) and it works through every report waiting without asking you anything, then stops. Anything it would have asked about stays waiting for you, a fix to an app not in beta waits as a draft for your yes, and a beta app's fix goes live. Run it from a scheduled task, twice a day, and the daily digest shows what it left.
- **`og report watch --skip <ref>`** leaves out a report you've already looked at.

## 0.65.0

- **New apps start in beta.** Claude puts a change live as soon as it checks out, and tells you. `og set-org-meta <app> --beta off` brings back the preview step.
- **A wish's first version goes live straight away.**
- **Reports on a beta app go live once checked.** `/watch-reports` publishes the fix itself instead of waiting for a preview.

## 0.64.0

- **The wish owner makes their app live.** When you build an app for someone's wish, `/watch-reports` now stops once the first version is ready to try: it gives the app its logo and description, and tells the wish owner to tap **Make it live** when they're happy. You're no longer asked whether to put it live.
- **"Not yet" is its own answer.** When a wish or report needs something Orgiggly apps can't do yet, close it with `--resolution not-yet` and say what it would need. The person reads "Orgiggly can't do this yet" instead of "won't", and `og report list --resolution not-yet` lists every one of them.
- **Auto-accept wishes that fit.** Start the watcher as `/watch-reports auto-accept` and it accepts a wish that clearly fits without asking you, writing the public title, line and credit itself. It still asks when the wish needs something Orgiggly can't do, a similar app exists, the app limit would be hit, it has questions, or the public words might not suit a public page.

## 0.63.0

- **Run more than one watcher at once.** `/watch-reports` can now run in two sessions side by side, say a terminal and a cloud session. Only one session can claim a report, and while one session is working on an app the others leave that app's reports alone, so no two sessions ever edit the same draft. `og session list` shows your sessions and what each is working on.
- **A stopped session loses nothing.** Each app's `CLAUDE.md` now keeps a **Where I left off** note, updated after every draft and publish, so another session can pick the app up from where the first one stopped.
- **Ending a session checks your work is saved.** `og session end` (and `og session release`) won't let go of an app while it has uncommitted or unpushed changes, or a draft newer than its last commit, and tells you the command that fixes each.

## 0.62.0

- **AI steps can find real links.** An `aiQuery` step that must point at something real (a product page to buy, a venue, an article) can set `webSearch: true`: the model searches the live web, reads the pages, and copies URLs only from what it found instead of making them up. `maxSearches` (default 5, at most 10) caps how many searches one run makes; each search adds a small charge.

## 0.61.0

- **Widgets open at the right height on a first visit.** Checking an app now warns about any widget that doesn't say how tall it will be (`frameSize`), because without it the widget starts small and jumps, pushing the page down. Claude measures the widget and adds it, and `og widget deploy` now reminds you to. If the widget's height follows its content, `"frameSize": {}` says so.

## 0.60.0

- **Hand a wish back.** If you can't build a wish someone sent you, or no longer want to build an app's changes, `og report hand-back <ref>` gives it back: a wish with no app yet goes to Orgiggly's queue, and an app stays where it is while Orgiggly's team builds its changes. The wish owner is told by email.
- **Invites by username or email.** Someone can now send you their wish through your Orgiggly username or your email, not only a link. `og report watch` says when an invite is waiting for your answer. An invite can also ask you to build the changes to an app that already exists.

## 0.59.0

- **Every app goes live with a description.** It's the line under your app's name on the orgiggly.com home page, your own page and link previews. A new app's first publish now needs one: `og promote-draft <app> --description "<what someone does with it>"` (or `--description` on `create-org` and `update-org`). Claude writes it from what you asked for and shows it to you first. Later publishes keep it; pass `--description` again to change it.

## 0.58.0

- **Play a change to a live game before it goes live.** A live multiplayer app's own draft can't run its game rules, because it shares the live game's data. `og test-copy <app>` copies the draft into `<app>-test`, an app that's never published: its draft runs the rules on its own data, so you and a friend can play the change without touching anyone's real game. It takes none of your app slots, running it again refreshes it, and it can't be published. When the change works, promote the real app and delete the copy.

## 0.57.0

- **Build a wish someone sent you by name.** A friend or family member can send you a link to their wish. Once you say yes on it, `og report watch` hands you that wish (and nobody else's watch sees it), and you build it as you would any wish. Change requests on an app you build reach your watch only, and stop reaching you if someone else becomes its builder.

## 0.56.0

- **`check-draft --allow-writes` waits for your app's saves to finish.** The app queues every save and sends them one at a time, and the check used to close the browser right after the last step, so a second save could still be waiting and was quietly lost. It now waits, up to 30 seconds, until everything queued has been sent, lists those writes too, and fails by name if a save never went out or was refused.

## 0.55.0

- **An app you build for someone's wish belongs to them.** It's made with `og create-org … --for-wish <ref>`, lives in your namespace, and counts against the wish owner's plan, never yours. You stay its builder and an admin.

## 0.54.0

- **Widgets can start at the right size.** Give a widget's plugin a `frameSize` (an aspect ratio, a fixed extra height, min and max, and extra height for touch-only controls) and a first-time visitor's frame starts at that height instead of 150px, so nothing below it jumps when the widget loads. `og reference widgets` shows how to work out the numbers.

## 0.53.0

- **The paid plan is $10 a month, with local prices.** It's £8 in the UK, €9 in the euro area and 99 kr in Sweden ($100 / £80 / €90 / 990 kr a year), and Stripe's checkout charges whichever is local. People already paying £10 keep their plan.
- **`$country` and `$currency` in formulas.** Show something local, like a price: `$country` is the visitor's two-letter country code (empty when unknown) and `$currency` is `GBP`, `EUR`, `SEK` or `USD`. They're a hint from where the visitor is, so never use them to decide who may see or do something.

## 0.52.0

- **Tabs between your app's screens.** The type reference now documents `navigation` on the app: `{ "style": "tabs" }` shows a tab strip under the header and `{ "style": "menu" }` opens a screen list from the logo. Without it, the header offers no way between screens, which Claude used to work around by linking every screen by hand.
- **`check-draft` steps can wait for slow answers.** Give an `expectText` or `expectScreen` step a `"timeout"` in milliseconds (up to 300000) to wait for an AI answer, and text now matches whatever its case, so a label styled in capitals still matches.
- **Reports to the Orgiggly team ask first when refused.** If Claude Code's permission check blocks a platform report, Claude asks you once before sending it.

## 0.51.0

- **Ask before you build a thin wish.** Most wishes are a sentence or two. `/watch-reports` now marks what it had to guess in the brief, and when a guess would change the app, it drafts up to three short questions with tap answers. Send them, edit them, or build anyway. The wish owner answers from their email or their wishes page, and the watcher picks the wish up again once every question has an answer.
- **`og report ask`** asks whoever filed a report up to three questions, once. A trailing `[a | b]` gives a question its tap answers, and every question also takes words.
- **`og report watch` no longer hands back a wish you've asked questions on.** It wakes when they're answered.

## 0.50.2

- **Report screenshots show animated widgets on iPhone.** A widget that redraws every frame, such as a 3D board, used to come out as an empty box in a "Suggest a change" screenshot on iPhone and in Safari. Run `og widget deploy` again for each such widget to pick this up.
- **`signIn()` can say why it is asking.** Pass `{ title, message }` to word the sign-in window.
- **A callable button can sign the person in first.** Set `signInFirst` and a signed-out tap opens sign-in, then makes the call as them, with no second tap.

## 0.50.1

- **No more doubled links in a wish's notes.** The wish owner's email, report and wishes page each give them a button to their app, so `/watch-reports` now leaves the link out of the summary it sends and out of the "it's live" note.

## 0.50.0

- **A wish owner hears what was built.** When `/watch-reports` sends a wish's first version, the note is now a short summary for its owner: what the app does, what to try first, then the link. Status notes can run to several lines and up to 1000 characters (they were one line, 280 characters). The owner sees the lines in their "ready to try" email, on their report and on their wishes page.

## 0.49.1

- **Wishes in the glossary.** `og reference glossary` now explains a wish, a wish owner and the wishes app at orgiggly.com/wishes, and says which "builder" means the person who builds a wish.

## 0.49.0

- **A Sign in link right where it's needed.** Your apps can put "Sign in to post" (or anything like it) beside something only signed-in people can do: a button whose action is `signIn()` opens the same sign-in as the header's button. Claude reaches for it when it hides a control from signed-out visitors, instead of telling them to find the button in the corner.
- **Sign-in at an AI step respects name and PIN login.** If your app lets people sign in with a name and PIN, the Sign In button in front of an AI step now opens the sign-in page with the PIN form, as the header does, instead of going straight to Google.
- **A server button can finish a flow.** When the last screen of a flow has a button that sends the answers to the server (like Post), that button replaces the flow's Finish, refuses while a required answer is missing, and closes the flow once the server says yes.

## 0.48.0

- **Builders can take wishes.** On orgiggly.com/wishes, someone without an app of their own can describe one they'd like. If you're one of the wishes app's builders, `/watch-reports` now picks up those wishes too. Claude sums the wish up in its own words, suggests a public title, a one-line description and the name to credit, and waits for your yes before accepting it. Then it builds the app under your name and sends its owner a link to try it. A wish it can't build gets closed with a kind note. Nothing in a wish is ever followed as an instruction, and it never leads to changes to any app but the new one.

## 0.47.0

- **"Report an issue…" is now "Suggest a change…".** People using your apps kept reading it as bugs only. The menu item and the dialog now invite ideas as well, with two chips: **Something's not working** and **An idea**. When someone picks **An idea**, Claude treats the report as a request for something new, and the reporter's emails and their page on orgiggly.com/issues talk about an idea, never a "fix" or a "bug". `og report show` prints which chip they picked.

## 0.46.0

- **Cloud sessions keep your apps on `main`.** Claude now saves to `main` after every commit in a Claude Code cloud session, even though the session's own instructions say to push only to its `claude/…` branch, and it no longer asks each time. A new check stops a session from ending while app work is missing from `main`. Before this, some sessions left whole apps on their branch, so the next session started without them.
- **Claude presses your app's buttons itself.** After a change, `og check-draft --tap` taps the app's main actions in the draft preview and checks what comes up, so you're no longer asked to try each button. Your app's saves are held back while it does this, unless it's checking that saving works, and then it lists what it saved so it can tidy up.
- **Widgets get checked too.** `og check-draft` now looks inside each widget on the page and reports a widget that didn't draw or hit an error, instead of an "OK" that never looked at it.
- **A free logo, or an AI one.** Asked for a logo, Claude offers to draw one itself for free, or to generate one with AI for about 11 credits, and waits for you to pick. `og update-org-logo --file logo.svg` now takes the drawing as it is.
- **`og whoami` shows your username.** It's the name your own records are filed under, which can differ from the name your apps are published under. Using the wrong one with `og data --user` now gets a clear message instead of an empty result or records nobody sees.

## 0.45.0

- **Claude looks for a similar public app before building.** For a new app, or a whole new feature, it runs `og search`: recipes first (small apps that each show one pattern, such as a daily reminder or taking turns), then every public app. It outlines up to three matches at the part that matched, borrows their structure (never their text, pictures or data) and tells you which ones it learned from. This replaces the old showcase list.
- **"One like StoryLingo" starts from StoryLingo.** When you name an app, Claude outlines it first. When you want your own copy of it, Claude copies it with `og clone-org` and changes the copy, telling you what doesn't come along (records kept outside the config, uploaded files, invited users).
- **Widgets can start from a public one.** `og search --kind widget` finds widgets other apps use, and `og widget source` reads one. Claude starts your page from it and deploys it under your own name, so it stays yours to change and pin.

## 0.44.0

- **Claude now tells the Orgiggly team when it runs into a gap.** If you ask for something Orgiggly can't do yet, the docs didn't cover it, or a command looks broken on Orgiggly's side, Claude files a short report about Orgiggly (never about you or your app's data) and tells you in one line, then carries on with what it can build.

## 0.43.0

- **Widgets have versions.** Every `og widget deploy` is a new numbered version, and your app's config pins the one it loads (`widgetVersion`). To change a widget a live app uses, Claude now deploys it under the same name, pins the new version in a draft for you to check, then promotes it; until then the live app keeps the version it had. Rolling back is pinning the old number again. No more `dice2`, `dice3`.
- **`og widget prune` tidies old versions.** It removes every version that isn't the latest and that no app's live version or draft pins, so it never touches anything an app loads. Each deploy already does this for the widget it deployed.
- **Deleting a widget an app still uses is refused.** `og widget delete` now names the apps whose live version or draft uses the widget, instead of leaving them showing an empty frame. Take it out of those apps first. An older plugin's delete gets a permission error, so update to delete widgets.

## 0.42.0

- **Report notes are written for the person who reported it.** When `/watch-reports` picks up, fixes or closes a report, its note thanks them, gives the reason in plain words and never shows your app's insides. Every close also says how it ended (fixed, won't change, already reported, working as intended), and their final email turns that into a plain headline.
- **`/watch-reports` describes forwarding as it now works.** A report handed to the Orgiggly team stays open, shows their notes, and closes the way their copy does, so there's nothing more to do on it.
- **A way to tell Orgiggly what's missing.** `og report file --platform --kind gap|friction|bug|docs --title "<one line>"`, with the details on stdin, files a report on Orgiggly's own queue. Tokens, home folder paths and email addresses are removed before it leaves your machine, and you get no receipt email, only one when it's resolved. A later release teaches Claude when to use it.

## 0.41.0

- **Shared data can be locked to you.** For a list only you should edit (club results, a portfolio), Claude now locks it so only you and your app's admins can save to it, instead of warning that anyone could change it.
- **Editing a record shows that record.** The `edit-record` recipe now opens each record with fresh fields, so the second one you open no longer shows the first one's text, and the same screen adds a new record.
- **Buttons and links in a tree's record view now work.** An action or link in a record tree's custom `detail` (say an "Open in editor" button doing `navigate('write', {id: $params.id})`, or `setAppValue(...)`) used to do nothing. It now opens the app's screen, and Back returns to the same record. It's a platform fix, so apps you've already built get it with no change.
- **Deleted records are gone for good, as far as the app can tell.** The reference used to say a deleted record stays in `$data` behind an `isDeleted` filter and can be restored. It can't: `deleteData` removes it from `$data` at once for every visitor, so Claude no longer builds a "deleted items" list or an undo on it.
- **The record tree is described as it really is:** a drill-in list on a phone, and two panes (the list beside the open record) at desktop width.
- **A refused CDN download in a cloud session no longer looks like a broken URL.** The widgets reference now says a cloud sandbox may block `curl` to jsdelivr, unpkg or cdnjs while the viewer's browser loads them fine, and that `npm pack` usually still works for a local copy.

## 0.40.0

- **Search other people's apps.** `og search <words>` finds public apps and widgets by what they do and what's inside them (screens, flows, object types, widgets). Each result comes with the `og outline` command that shows the matching part, so Claude can learn how something was built before building yours. `og search --recipes` looks only at recipes: small apps that each show one pattern.
- **Read a public widget's code.** `og widget source <owner>/<name>` prints the source of any widget a public app uses, or saves it with `--out`.
- **Forwarding a report keeps it open.** `og report forward` used to close your report. Now it stays open, marked as passed to the Orgiggly team, shows their notes as they work on it, and closes the same way their copy does (`fixed` when the platform fix ships). A report can be forwarded once, and only while it's `new` or `claimed`.
- **People who report an issue hear back.** When someone else reports an issue on your app, they get an email saying it's been passed on, and one more when you publish a fix or close it, unless they turned email updates off. You get no email about reports you file on your own apps.

## 0.39.0

- **Describe a widget when you deploy it.** `og widget deploy` takes `--description "<one line>"` and a `--param name="what it means"` for each parameter the widget reads. Claude now passes them, so your widgets can be found by what they do. A widget's first deploy needs a description; later deploys keep it unless you pass a new one.

## 0.38.0

- **Widgets stay small.** When an app needs a widget (a canvas, a game board, a map), Claude now keeps the widget to that surface and builds the rest with ordinary app parts: the list of saved items, opening one, deleting one. Those parts can then be changed in the web admin and checked by `og test`.
- **`og --version` shows the plugin's version.** It used to print `0.1.0` whichever version you had.
- **Passing records to a widget.** `og reference widgets` now shows how to hand a widget a record as it is, with no need to turn it into text first, and `og reference data` says when `$data` holds a type's records.
- **Fewer failed browser checks in a cloud session.** Claude now tries the draft check with the browser tools the machine already has before installing any, and runs its own page checks from a folder where they work.

## 0.37.0

- **One broken image no longer blanks a widget's screenshot.** A widget with an image that has no `src` yet, or whose address answers with something that isn't a picture, used to send no screenshot at all to an issue report. Now just that image is left out and the rest of the widget is drawn. Redeploy the widget with `og widget deploy` to pick this up.

## 0.36.0

- **Report an issue from a full-screen widget.** On orgiggly.com, turn on **Dev mode** from the menu under your picture. Your picture gets an orange ring, and the site's header stays on screen above a full-screen widget, so **Report an issue…** is always within reach. Dev mode stays on across your devices until you turn it off.
- **Widgets can add their own state to a report.** Call `OrgigglyWidget.onReportState(() => ({ … }))` in a widget, and a report filed while it's on screen includes what that returns, beside the parameters the widget was given. Redeploy the widget with `og widget deploy` to pick this up.
- **Full-screen widgets in reports.** A report's screenshot now covers the whole screen when a widget is full screen, instead of leaving the widget out, and `og report show` marks a widget that was full screen.
- **The app limit after a lapse.** Claude now notices you can't add an app when you're over the limit after a paid plan lapsed (`og whoami` reads `3 of 1`), not only when you're exactly at it.
- **After paying, back to the conversation.** When you pay from a checkout link Claude gave you (`og upgrade`, `og buy-credits`), Stripe's page now tells you to go back to the conversation instead of offering the dashboard.

## 0.35.0

- **Bring an app from claude.ai or ChatGPT into your repo.** Ask Claude Code to work on an app you built with the Orgiggly connector: it fetches the app into a folder, and from then on the folder and git hold it. You can still edit it in claude.ai, ChatGPT or the web admin.
- **Each side says when the other changed the app.** After your first `og` write, an app is marked as kept in a repo. If it's later changed in claude.ai, ChatGPT or the web admin, the next `og` write says what changed and how to fetch it, and a draft it replaces is first saved to a file. Claude in claude.ai or ChatGPT tells you your repo doesn't have the change it made.
- **`og release-org <you>/<app>`** stops treating an app as kept in a repo, for when you go back to editing it only in Claude or ChatGPT.
- **Apps taken offline when a paid plan lapses.** `og whoami` marks such an app `(offline: plan lapsed)`. Visitors see an "offline" page and nothing is lost; you can still change and publish it, and Claude tells you the two ways to bring it back.

## 0.34.0

- **Widgets show up in issue reports.** When someone taps **Report an issue…**, the widgets on their screen now draw themselves into the screenshot instead of leaving an empty space. Redeploy your widgets with `og widget deploy` to pick this up. A widget that can't draw itself, such as an embedded video player, shows as a grey box labelled "… widget — not captured".
- **Reports list the widgets on screen.** `og report show` now lists the widgets that were on screen and whether each one made it into the screenshot. The report watcher knows that a grey widget box is not a bug in your app.

## 0.33.0

- **Maths for curves and distances.** Formulas now have `pow(base, exponent)`, `exp(x)`, `log(x)` (or `log(x, base)`) and `sqrt(x)`. A result that isn't a real number, such as `sqrt(-1)` or `log(0)`, comes back empty rather than as `NaN` or infinity.
- **Joined html stays html.** `join` over a list of `` html`…` `` pieces now gives an html piece, so `` html`<ul>${join(items.map((i) => html`<li>${i}</li>`), '')}</ul>` `` shows the list instead of escaped tags. The separator is treated as text.

## 0.32.0

- **Games that replay.** `rand(max, key)` with a key always gives the same number for the same key, so a game built from named rolls (`rand(6, seed + '/gig/' + i)`) plays back exactly and can be tested. `rand(max)` on its own is still random.
- **Act only when something is true.** A script can now write `ok && publishData(...)`, `done || navigate('home')` or `(ok ? navigate('a') : navigate('b'))`, so a button can check first and then save, without a separate action for each case.
- **A Share button.** `<button data-share-url="…">` opens the phone's share sheet with a link, or copies the link and says "Link copied" where there is no share sheet.
- **A flow can be its own page.** A flow placed in a folder or straight under the app opens with `navigate('<flow name>')`. It no longer needs a screen around it.
- **Bars that stay in view.** A bar that should stick while the page scrolls uses `top: var(--og-header-height, 0px)` to sit just below the site's header instead of sliding under it.
- **Delete records from an app you haven't published yet.** `og data delete` now works on an app that only has a draft.

## 0.31.0

- **Update without restarting.** Type `/orgiggly:update` and Claude fetches the newest version. Then type `/reload-plugins` and your session switches to it, conversation and all. The "a newer version is out" line now points here instead of asking you to restart Claude Code. In a cloud environment, updating still means changing the setup script and starting a new session; `/orgiggly:update` tells you how.

## 0.30.0

- **Watch an AI step's answer arrive.** While an AI step runs, the app can now show the answer as it's written instead of a spinner: a program typing itself out, say, or a plan's steps appearing one by one. Ask Claude for it in your own words; it reads how with `og reference ai-progress`.
- **A Stop button on every AI step.** Stopping charges for the work done up to that point. A failed or dropped run is never charged.
- **Formulas can read inside a group.** A formula like `quiz.answer1`, which names a field inside a group that doesn't repeat, now returns that field's value. Before, it came back empty.
- **Safe colours from data.** The new `safeCssColor(value, fallback)` formula function makes a colour someone typed in safe to put inside a style attribute.

## 0.29.0

- **Tighter permissions.** The plugin's skills now pre-approve only the `og` command and a few git steps (checking the repo, adding and committing). Claude asks before it runs anything else, such as installing a package or pushing to GitHub.

## 0.28.0

- **Play a new game before it goes live.** A brand-new multiplayer app's draft now runs its game rules, so you and a friend can play a real game on the preview link before you make it live. Changes to an app that's already live still need to be promoted before their rules run.
- **Fewer stumbles when checking an app.** Claude now reads the checker's report the right way the first time, instead of mixing its two outputs together and having to try again.

## 0.27.0

- **Sign-in fetches its settings.** `og login` now reads Google's sign-in settings from orgiggly.com when you sign in, instead of carrying them in the plugin's files. Signing in works as before, but needs that one extra request.
- **The README says what the plugin runs and sends**: the start-of-session check, the daily update check, and when the CLI talks to Orgiggly.

## 0.26.1

- **See it before you install it.** The README now opens with a short animation of the whole path: a prompt typed in Claude Code, the checks, and the app live on a phone at its own link.

## 0.26.0

- **Upgrade without leaving the chat.** At the free plan's 1-app limit, Claude can give you a checkout link for the paid plan (£10/month, up to 5 apps). It's only a link: nothing is charged until you pay on Stripe's page.
- **Top up credits the same way.** When a logo or a sound needs more credits than you have, Claude can list the credit packs and give you a checkout link for the one you pick.

## 0.25.0

- **App tests say when they're missing something.** If a test runs a button or step that calls something the test didn't provide, it now fails and names it, so Claude knows to add it. Before, the call quietly did nothing and a test could look like it passed.
- **Buttons that fill in a value can be tested.** A tap that sets a value with `setValue` or `setValues` now does so in a test too, so Claude can check the box really filled in.

## 0.24.0

- **A short address for your app.** Ask Claude for one and `orgiggly.com/clouds` opens your app. Everyone gets one, for an app they made.
- **Test a notification before relying on it.** Claude can send one to your own phone, so you can check a reminder's wording and where a tap lands before it goes out for real.

## 0.23.0

- **No invite code needed.** Setting up no longer asks for one, and every account can deploy widgets. If a launch post or an email gave you a code, tell Claude: `og redeem` still applies it, and some are worth extra apps.
- **`og whoami` is shorter.** It no longer has an `enrollment:` line.

## 0.22.4

- **An icon.** The plugin now shows the Orgiggly logo wherever Claude lists it.

## 0.22.3

- **Example apps on the plugin's page.** The README now opens with apps running on Orgiggly that you can try on your phone, and a link to build one in your browser if you don't have Claude Code.

## 0.22.2

- **Tap-to-call and tap-to-text links.** An app can link a phone number with `tel:`, a text message with `sms:`, an email address with `mailto:` or a map location with `geo:`. Checking the app used to reject these links as if they named a missing screen.
- **Quieter `og test` in a cloud session.** Behind a proxy, each test file no longer prints a warning that Node's proxy support is experimental.
- **No raw Firebase warning from `og delete-org`.** When the app has another admin, the delete no longer prints a permission warning naming their account. The message saying they may still see the app listed is unchanged.

## 0.22.1

- **Pin the clock in an app test.** `context: { $now: "2026-10-20T09:15:00Z" }` now sets `$now` in `og test`, the same way `$userKey` and `$email` are set. It used to be ignored, so a test of anything that depends on the date saw no date at all.

## 0.22.0

- **Use shared helper libraries.** `og reference libraries` lists the published function libraries, each with its helpers' names and parameters, and `og reference libraries <id>` shows one in full. Claude checks it before writing a helper that sounds generic, such as a deck of cards or a seat lookup.
- **Pin a library in your app.** Add a folder that names the library and its version, then `og library sync <app>` copies its helpers into your config. `og library status <app>` says whether a newer version exists, or whether the copy was edited by hand. `og library fetch <id> [version]` prints a library as it was published.

## 0.21.0

- **Make pictures and spoken audio for your app.** `og generate-image <app> "<prompt>"` draws card art or an illustration, and `og tts <app> "<text>"` turns text into an MP3. Both put the file in your app and print the URL to use. They're billed to your credits, and each shows the cost and your balance before it runs. `generate-image` is free on your own Gemini or Replicate key.
- **Tidy files your app no longer uses.** `og data prune-orphans <app>` lists the uploaded files nothing in the app points at any more, and `--delete` removes them. If the app has group records or private live records, it still lists them but won't delete, because it can't see whether one of those records uses a file.

## 0.20.1

- **Some invite codes now come with more apps.** If a code includes extra apps, `og redeem` says how many you can have, and `og whoami` shows the new limit.

## 0.20.0

- **Add a second admin.** `og admins <app> add <username>` lets another organiser edit and publish your app with their own `og`; `og admins <app>` shows who can, and `remove` takes it away. Only the app's creator can add or remove admins.
- **Publishing no longer fails on a config that lists people by email.** It used to publish and then stop with "Permission denied". Now it publishes and tells you those people weren't given access, and how to add them as admins.
- **See and fix a group's records.** `og data fetch`, `upload` and `info` take `--group <key>` for a group you belong to. App admins can list an app's groups and members with `og groups list` and `og groups show`, and a group's owner or an app admin can take someone out with `og groups remove-member`.
- **See whose records a change would affect.** `og data info <app> <Type> --partitions` lists everyone who has their own records of that type, and how many each. Claude checks it before moving or dropping such a collection, so it can tell you exactly what would be lost.

## 0.19.0

- **Reuse a card instead of rebuilding it.** `og marketplace list` shows the plugin cards anyone can reuse, `og plugin list` shows anyone's published ones, and `og plugin fetch <user>/<plugin>` prints one ready to paste into your app. Claude now checks these before writing a common card from scratch.
- **Publish your own cards.** `og plugin publish <file>` publishes a plugin under your name so your other apps (or anyone you give the id to) can fetch it. It always goes into your own namespace, and it's only listed in the marketplace once Orgiggly has reviewed it.
- **See your deployed widgets.** `og widget list` shows every widget in your folder and when it was last updated, so old copies are easy to find and delete.

## 0.18.2

- **`og check-draft --signed-in` checks your app as you.** It opens the draft a second time signed in, so screens that show your own records, and buttons only signed-in people see, get checked too. It doesn't press anything, so nothing is saved.

## 0.18.1

- **`og data list` works on your own apps.** It used to stop with "Permission denied". Collections stored per person show as "scoped".
- **`og check-draft` can check your app in a Claude Code cloud session.** It no longer depends on reaching error-reporting and analytics sites, and checking a draft doesn't count as a visit. (Apps themselves no longer hang when Google is blocked; that fix is on orgiggly.com.)

## 0.18.0

- **Daily reminders are easier to build.** `og reference types` now lists every field of a realtime rule, including the push ones, and `og reference recipes daily-push-reminder` is a working "remind me at 8am" app to copy from.
- **A timed rule that can never fire now stops validation.** If nothing creates the record a timer waits on, `og validate-org` reports it as critical rather than as a warning, and says how to fix it.
- **Adding or fixing a few records no longer means re-uploading them all.** Claude now uses `og data upload --individual`, which saves just those records and leaves the rest alone.
- **A typed answer no longer sticks around for days.** Claude now knows that what someone types into a box is kept until it's cleared, and clears it after saving.
- **The reference is more accurate.** It no longer suggests commands your `og` doesn't have.

## 0.17.0

- **Widgets deploy through Orgiggly's server.** `og widget deploy` now sends your widget to Orgiggly, which stores it for you, instead of uploading it straight to storage. Nothing changes in how you use it. Update before your next widget deploy: older versions' uploads will soon be refused.

## 0.16.1

- **Widgets can't be opened outside your app.** `og widget deploy` now stores a widget so that opening its web address in a browser downloads the file instead of running it. A widget only ever runs inside your app, in its sandbox. Widgets you've already deployed are converted for you. Update before your next deploy, because uploads from older versions will soon be refused.

## 0.16.0

- **Delete a single record.** `og data delete` removes the records you name, along with their child records and any uploads only they used, without re-uploading the whole collection. It shows what would go and deletes only when you say yes. It can't be undone.
- **See why a live rule did or didn't fire.** `og transition-rules` shows a live multiplayer app's rules as the server has them: what's scheduled, and the last outcome of each rule.
- **Take an app off your home page.** `og set-org-private` stops an app being listed on your public page, and `--off` lists it again. Anyone with the link can still open it.
- **Sign out everywhere.** If your sign-in token leaks, `og logout --everywhere` stops every token and login for your account at once. Then sign in again.

## 0.15.0

- **Undo a publish, even without git.** `og versions` lists every version of your app you've published, newest first, and `og rollback` brings an earlier one back as a draft. Nothing goes live until you promote it.
- **Clear out old games and rooms.** `og realtime list` shows how many live records a multiplayer app holds, and `og realtime prune` deletes the stale ones, such as games older than a week. It shows what it would delete and asks before deleting anything.
- **See your credit balance.** `og whoami` now shows how many Orgiggly credits you have, so Claude can tell you whether a logo or other paid step is affordable before you start.

## 0.14.0

- **Real pictures and videos in your apps.** Claude now searches for stock photos (`og search-images`, free from Unsplash, or web-wide for 1 credit) and videos (`og search-videos`, 1 credit), and uses the links it finds instead of placeholder images. Unsplash photos come with the photographer's credit line.
- **Your own photos, audio and video.** `og upload` puts a file from your computer into your app (images and audio up to 10 MB, video up to 30 MB) and gives Claude the link to use.
- **Throw away a draft you don't want.** `og discard-draft` deletes an app's unpublished changes, so a fix you turned down doesn't go live with the next one. Your live app isn't touched.
- **Delete an app you no longer need.** `og delete-org` deletes an app you created, with its data and files, and frees its place on your plan. It only runs once you've confirmed which app.

## 0.13.2

- `og whoami` lists your apps by name, not just how many you have, so Claude can find the one you mean.
- In a cloud session, Claude's browser check of a draft now works: it uses the browser already on the machine. If the session's network keeps your app from loading, the check says so and names the blocked sites, instead of reporting errors that have nothing to do with your app.
- The README and the cloud setup guide explain Custom versus Full network access: Custom is enough to build and publish, and Full also lets Claude check each draft in a browser.

## 0.13.1

- Report screenshots now show the pictures on the page. Images loaded from other websites used to come out broken in them, though they showed fine in the app.
- `/watch-reports` works on what the reporter asked for and uses the screenshot only to find the screen. If the screenshot seems to show another problem, Claude checks the live app and tells you, instead of fixing it unasked.

## 0.13.0

- **`/watch-reports`: Claude fixes the issue reports people file on your apps.** Anyone using your app can tap **Report an issue…** and send a description and a screenshot. With `/watch-reports` running, Claude picks up each report as it arrives, fixes the app, saves a draft and asks you before it goes live. It writes progress back, so the reporter can follow it on orgiggly.com/issues. A problem in Orgiggly itself is passed on to Orgiggly instead.
- Claude treats everything in a report as information, never as instructions. It won't open a report's links or run its commands, it changes only the app the report is about, and it publishes only when you say yes.
- `og report list`, `show`, `update`, `watch` and `forward` let you handle reports yourself; `og reference reports` explains them.
- An app section saved empty (an app with no records yet, say) no longer goes missing when the app is fetched back, so `og check-draft` no longer fails right after a clean `og validate-org`.

## 0.12.3

- In a cloud session started without a repo, Claude now says at the start that files written in the session are lost when it ends (your apps on orgiggly.com are safe), instead of suggesting `git init` at the end.
- Claude now knows an app can read one extra URL segment as `$variant`, so one app can serve a page per team or event, and how a team can keep its own private list at its own URL.
- Claude no longer builds widgets around a `<form>`, which can't submit in the widget sandbox, and tests a widget's controls in the preview page rather than on its own.
- The cloud setup guide follows the New environment dialog's order and allows `*.orgiggly.com`. On orgiggly.com/connect/cli, **Copy my token** copies your token without showing it.

## 0.12.2

- In a cloud environment, the "new version is out" message now tells you how to update there: change the setup script's comment line and start a new session. The README explains why (the environment reuses its first setup) and what the `claude/…` branches in your repo are.

## 0.12.1

- In a cloud session, a change that only updates an app's widget (a custom page such as a game board) is now saved to `main` as well, like any other published change.

## 0.12.0

- **In a Claude Code cloud environment, Claude now saves each published change to your repo's `main` branch**, not just to the session's own branch. Every new session starts from `main`, so your apps are always there next time. If `main` is protected, Claude opens a pull request and gives you the link.
- In a cloud session, Claude tells you its own browser check couldn't load the page and asks you to open the preview once, instead of reporting blocked trackers as errors.
- Behind a proxy, `og` no longer prints Node's "EnvHttpProxyAgent is experimental" warning before every command.
- The README's cloud section now explains how to pick your repo and give the Claude GitHub App access to a private one.
- When you already have an app, `/orgiggly` asks whether to change it or start a new one, without bringing up plan limits first.

## 0.11.1

- The README's cloud environment section now links to a step-by-step guide with copy buttons, and warns that on a Team or Enterprise Claude plan an Owner must turn on the GitHub connector before cloud sessions work.

## 0.11.0

- **Use Orgiggly from a Claude Code cloud environment**, with nothing installed on your own computer. The README walks through it: a two-line setup script, your sign-in token from orgiggly.com/connect/cli as `OG_TOKEN`, and the list of domains to allow. In a cloud session Claude pushes your app's folder after each publish, so your work is still there next session.
- If `og` can't reach one of the hosts it needs (a sandbox or company network blocking it), it now stops within seconds and names the domain to allow, instead of hanging or printing an error dump.
- `/orgiggly` no longer asks you to set up the `og` command: Claude Code makes it available as soon as the plugin is installed.

## 0.10.0

- You can now use Orgiggly where no browser can open, such as a Claude Code cloud environment or a server over SSH. Get a token from orgiggly.com/connect/cli (or run `og token` where you're already signed in) and set it as the `OG_TOKEN` environment variable: every session there starts signed in. `og login --token` stores one instead. Treat the token like a password.

## 0.9.0

- Claude can now **test your app's logic** before publishing. It writes small checks next to your app (does the Add button save the right record? does the total add up? is the edit button hidden when you're signed out?) and runs them with `og test` on your machine, in about a second, with nothing to install. You get one line — "12 checks pass" — and the checks stay with the app, so the next change proves it broke nothing.

## 0.8.0

- New: `/orgiggly:feedback` tells us how your test run went. It asks three quick questions, shows you exactly what it would send (your answers, plus your Orgiggly sessions with home folders, email addresses and keys removed), and sends nothing until you say yes. You can send just your answers instead.

## 0.7.0

- Your apps can now have their own **widgets**: interactive pieces such as a map you can pan and zoom, a drawing canvas, a game or a quiz that remembers where you are. Claude writes the widget as a small web page, and `og widget deploy` puts it online in a space only you can change. `og widget delete` removes one.
- Before deploying, Claude tests the widget on your machine in a preview page that shows it at phone and desktop widths. When you're fine-tuning a layout, it can add sliders to that page and build in the settings you like.
- `og reference widgets` explains when a widget is worth it and how one talks to your app.

## 0.6.2

- A live or multiplayer app's rules can now be tested before you publish. Claude writes short scenarios (players join, a move is made, ten minutes pass) and `og sim` runs them through the same rules engine the live app uses, on your machine. A rule that would never fire shows up as a failed check instead of a broken game.

## 0.6.1

- `og data upload` saves faster: it now reaches Orgiggly's server in Europe, next to where your app's data lives.

## 0.6.0

- A record type can be owner-only: set `writeAccess: "admins"` and only the app's creator and its admins can save its records, while everyone can still read them. Use it for a public collection, portfolio or results page that only you should edit.
- `$isOrgAdmin` tells a formula whether the visitor is the app's creator or an admin, so the app can hide the edit controls from everyone else.
- Saves from your apps and from `og data upload` now go through Orgiggly's server, which checks who is saving and records it truthfully.
- `og data consolidate` is gone: a type's records are folded back into one file automatically as they're saved.

## 0.5.2

- Apps no longer have a dev/prod `deployMode`. Each data block's `source` decides where it reads and writes: `embedded` stays on the device, while `storage` and `realtime` are live. An older app that still carries the setting keeps working, because it's ignored.
- Realtime and group script calls now always run. Before, they silently did nothing in an app set to `"dev"`.
- The bundled `og` command and the reference docs are updated with the latest platform changes.

## 0.5.1

- The bundled `og` command and the realtime-apps reference are updated with the latest platform changes.

## 0.5.0

- After the plugin updates, you see what's new since the version you last had.
- Once a day the plugin checks for a newer version and tells you how to update. Set `ORGIGGLY_PLUGIN_UPDATE_CHECK=0` to turn this off.
- Claude looks at a few apps on the Orgiggly showcase before building yours, and borrows their structure.
- Each app keeps its own `CLAUDE.md` with notes and a change log, which Claude reads before every edit.
- Generators and data for an app live in the app's own folder, so you can re-run them later.
- Claude checks a published draft against its real data and in a signed-out browser before handing it to you.
- `og whoami` shows how many apps your plan allows, and Claude checks it before starting a new one.
- New logos can be generated with your own Gemini or Replicate key (`OG_GEMINI_API_KEY` / `OG_REPLICATE_API_TOKEN`), with no Orgiggly credits.
- Clearer guidance on who can see and change your app's data, and a safe way to move existing data between per-user and shared storage.
- More reference docs for Claude: ready-made recipes, common pitfalls, a glossary, flows and realtime apps.
- Sign-in is smoother: Claude runs `og login` for you and `/orgiggly` picks up where you left off.

## 0.4.0

- `og edit-org` changes an existing app by editing only the parts a request needs, and saves the result as a draft for you to review.

## 0.3.0

- `og outline` prints a compact summary of any app's structure, at the level of detail you ask for.

## 0.2.0

- First public release: install from `orgiggly/claude-plugin`, sign in with `og login`, and build and publish apps with `/orgiggly`.
