# Widgets: your own interactive components

A **widget** is one self-contained web page (`index.html`) that an app shows inside
a locked-down frame. You write it, deploy it with `og widget deploy`, and point an
app's plugin at it. It's how an app gets things a content template can't do: a map
you can pan and zoom, a drawing canvas, a game, a quiz that remembers where you are.

## Widget or content template?

Use a **widget** when the thing needs any of:

- **state across interactions**: a game in progress, a drawing, a half-done quiz;
- **pointer gestures**: pan, zoom, pinch, drag;
- **a canvas, WebGL or animation** driven by script;
- **to update in place** when the data changes: the app re-sends the params and the
  widget redraws, with no reload and no lost state;
- **to send something back**: a value the app stores (`postValue`) or an app action
  it runs (`runAction`).

Markup with light interactivity (cards, lists, tables, badges, simple charts,
buttons that run an action) stays a **content template**. A widget costs a deploy
and a sandbox; a template costs neither. Never fake a widget with tens of KB of
inline SVG or data in a template: it bloats the config, re-renders on every data
change, and still can't zoom or pan.

## How it fits together

1. The page lives at `widgets/<name>/index.html` in your project.
2. `og widget deploy <name>` sends it to Orgiggly, which stores it in your own
   widget folder (only you can write there), and prints a **plugin block**.
3. That plugin goes in the app's `plugins`; a node whose `type` is the plugin's name
   shows the widget, and its `parameters` are what the widget receives.
4. In the app, the page runs in an `<iframe sandbox="allow-scripts">` and talks to
   the app only through the **bridge**: `postMessage` messages wrapped by the small
   `OrgigglyWidget` script.

## Writing the page

Load the bridge with exactly this tag, and copy `widget-bridge.js` next to the page
while you test. `og widget deploy` replaces the tag with the bridge's code, so the
page you test is the page you deploy:

```html
<script src="widget-bridge.js"></script>
```

The bridge API (all on the global `OrgigglyWidget`):

| Call | What it does |
|---|---|
| `connectWidget((params) => { … })` | Tells the app the widget is ready. The callback gets the params, and is called **again every time they change**. Returns a channel with the calls below. |
| `channel.postValue(value)` | Stores a JSON value as the widget node's value. The app reads it as `@<node name>`. |
| `channel.runAction(name, params)` | Runs the action `name` declared on the widget node (`actions`), passing only the params that action lists. |
| `channel.postImage(dataUrl)` | Uploads an image (e.g. `canvas.toDataURL()`); the node's value becomes `{ url, ext }`. |
| `channel.setFullscreen(on)` | Asks the app to make the widget fill the screen, or go back. |
| `OrgigglyWidget.onCommand(name, (args) => …)` | Handles `sendToWidget(<node name>, name, args)` from an app script. |
| `OrgigglyWidget.startMicrophone()` / `stopMicrophone()` | Starts or stops listening to the viewer's microphone (see **Listening to the microphone** below). Call `startMicrophone` from a tap. |
| `OrgigglyWidget.onMicrophoneState((state) => …)` | The microphone's state: `on`, `off`, `declined`, `blocked` or `unavailable`. |
| `OrgigglyWidget.onAudio((samples, sampleRate) => …)` | Microphone sound while the state is `on`: a `Float32Array` of mono samples in -1…1, about every 40 ms. |
| `OrgigglyWidget.onReportState(() => state)` | Gives an issue report the widget's own state (JSON: the current step, score, selection). Called when someone files "Suggest a change…"; keep it small and leave out anything private. |

The frame resizes to the page's height on its own; keep `body` auto-height.

### Rules that bite

- **Build the page at load, not inside the `connectWidget` callback.** Params can
  arrive late, and anything started at load (timers, resize listeners) must not
  depend on them. Paint a default, then let params refresh it.
- **The callback runs again on every param change.** Re-render from the params; don't
  reset state the user built up, and don't restart work that's already running.
- **No `<form>` submits.** The sandbox has no `allow-forms`, so pressing a submit
  button does nothing and its `submit` handler never runs. Use plain inputs with a
  button `click` handler, and a `keydown` handler for Enter.
- **No `localStorage`, `sessionStorage`, cookies or IndexedDB.** The frame has no
  origin of its own, so they throw. Keep state in memory, and send anything that must
  survive a reload back with `postValue`, then read it back as a param.
- **External files:** `<script src>` and images load from any CDN. `fetch()` needs
  the server to allow any origin (`Access-Control-Allow-Origin: *`), as jsdelivr,
  unpkg and cdnjs do. A cloud coding sandbox may refuse those hosts to your own
  `curl` ("the egress proxy refused the connection") while the viewer's browser loads
  them fine. That says nothing about the URL. If you need the file locally (to test or
  inline it), `npm pack <package>@<version>` usually still works there.
- **Under 2 MB** after the bridge is inlined. Load big data or libraries from a CDN.
- **No embedded players or signed-in services.** A user widget always gets the
  strictest sandbox: YouTube or Spotify players, and the viewer's connected
  accounts, are not available inside it. Use the app's own video and embed nodes.
- **No `getUserMedia`.** Browsers refuse the microphone and camera inside the
  widget's frame. Use `startMicrophone` and `onAudio` instead; there is no camera.

The plugin ships a starter page, `reference/examples/widget-hello.html`: params in,
a value out, and an action.

## The plugin and the node

`og widget deploy` prints the plugin; add a parameter for each param the page reads:

```json
{
  "type": "plugin",
  "name": "tapcounter",
  "runtime": "sandboxed",
  "widgetOwner": "<your uid, as printed>",
  "widgetVersion": 3,
  "htmlTemplate": "",
  "parameters": [
    { "name": "name", "type": "text", "description": "Who to greet" },
    { "name": "start", "type": "number", "description": "Starting count" }
  ]
}
```

- `name` must stay the deployed widget's name: it's how the app finds the page.
- `widgetVersion` pins the version the app loads (see **Versions** below). Keep
  the number the deploy printed.
- `runtime: "sandboxed"` and `htmlTemplate: ""` are both required.
- Set the app's top-level `"minClientVersion": 6` (or higher). An older app would
  otherwise ignore `widgetVersion` and load the latest deploy. A plugin with no
  `widgetVersion` needs only 5.
- `embedsThirdPartyMedia` and `connections` are first-party only; the validator
  rejects them on a plugin with `widgetOwner`.
- `devices: ["microphone"]` lets the widget ask for the microphone, and needs
  `"minClientVersion": 9` (see **Listening to the microphone**).

**Set `frameSize` whenever the widget's height is predictable.** On someone's first
visit the frame starts 150px tall and jumps when the page reports its height, which
pushes everything below it down the screen. `frameSize` tells the app how tall the
widget will be at a given width, so the first frame is already right:

```json
"frameSize": { "aspectRatio": 1, "extraHeight": 220, "maxHeight": 720 }
```

The height is `width / aspectRatio + extraHeight`, kept between `minHeight` and
`maxHeight`; every part is optional and every number is positive.

- A board that fills the width: `{ "aspectRatio": 0.53, "maxHeight": 900 }`
  (`aspectRatio` is width ÷ height, so under 1 is taller than wide).
- A square board under a fixed header or controls: `aspectRatio: 1`, plus the
  controls' height as `extraHeight`.
- A fixed-height launcher or card: `{ "minHeight": 120, "maxHeight": 120 }`.
- A height that follows the content (a list that grows, a page of text): `{}`.
  The app then uses the height the widget reports, and the validator knows you
  chose that. A sandboxed widget with no `frameSize` at all draws a warning.
- Controls shown only on a touch screen (an on-screen d-pad, when the page checks
  `matchMedia('(pointer: coarse)')`): add their height as `touchExtraHeight`. It's
  added after `maxHeight`, so the cap stays the board's.

To get the numbers, open the app at a phone width and a desktop width and read the
frame's height at each in a browser, with touch on and off if the page differs. After one visit the app
remembers the real height for that browser, so `frameSize` only shapes first visits.
It needs no `minClientVersion`: an older app ignores it.

Use it like any plugin. Each parameter value is a formula, and `actions` declares
what `runAction` may call:

```json
{
  "type": "tapcounter",
  "name": "counter",
  "parameters": { "name": "@$username", "start": "@0" },
  "actions": {
    "finished": {
      "params": ["count"],
      "script": "setAppValue('lastCount', $params.count); navigate('results')"
    }
  }
}
```

Elsewhere in the app, `@counter` is whatever the widget last sent with `postValue`.

**Passing records.** A parameter can carry any JSON value, so hand the widget
records as they are; there's no need to turn them into a string first (declare
the parameter as `"type": "text"`):

```json
"parameters": { "drawing": "@filter($data.Drawing, it.id == openId)[0]" }
```

`$data.<Type>` only holds a type the app loads: one that some node binds with a
`data` block, or that has records in `objectInstances` (see `og reference data`).
A list of the records elsewhere in the app is such a binding, so a widget that
shows one record needs nothing more.

### Listening to the microphone

A widget can hear the viewer's microphone, for a tuner, a level meter or a
clapping game. The page never opens the device itself: the app does, after asking
the viewer in its own words, and passes the sound in.

1. Declare it on the plugin: `"devices": ["microphone"]`, and set the app's
   `"minClientVersion": 9` (or higher). An older app would never answer.
2. Listen for the answers at load, then ask from a tap:

```js
OrgigglyWidget.onMicrophoneState((state) => showMicState(state));
OrgigglyWidget.onAudio((samples, sampleRate) => detectPitch(samples, sampleRate));
startButton.addEventListener("click", () => OrgigglyWidget.startMicrophone());
stopButton.addEventListener("click", () => OrgigglyWidget.stopMicrophone());
```

The first time, the viewer sees an Orgiggly dialog naming the app ("Use your
microphone?"), and the browser may ask as well. Their answer is remembered for
this app in that browser, so the next visit goes straight to `on`. While it
listens, the app shows "Microphone on" with a Stop button above the widget.

| State | Meaning |
|---|---|
| `on` | Listening; `onAudio` is getting chunks. |
| `off` | Stopped: your `stopMicrophone`, or the viewer pressed Stop. |
| `declined` | The viewer said "Not now". Asking again on this page gets `declined` at once; offer a fallback. |
| `blocked` | The browser or the device refused the microphone. |
| `unavailable` | No microphone, or the plugin doesn't declare `devices`. |

The sound arrives raw: no echo cancelling, noise suppression or automatic gain,
so an instrument sounds as it is. Chunks are 2048 samples (about 43 ms at
48 kHz). In the test harness no app answers, so the state never arrives: give the
page a way to work without the microphone, and try the real thing in the app.

## Testing locally

The deployed app shows one data state, behind a draft and a cache, so review the
widget locally first:

1. Put `index.html`, `widget-bridge.js` and `widget-harness.html` in the widget's
   folder. The plugin ships the last two as `reference/widget-bridge.js` and
   `reference/examples/widget-harness.html`.
2. Serve the folder: `npx --yes serve .` or `python3 -m http.server`. Opening the
   file directly (`file://`) doesn't work.
3. Open `widget-harness.html`. It frames the page as the app does, sends each
   scenario's params at 330, 414 and 900 px wide, logs every value, action and image
   the widget sends, and has **Reload widget** and **Re-send init** buttons.
4. Try every control **inside the harness's frames**, not on `index.html` opened on
   its own. Outside the sandbox a `<form>` submits and storage works, so a widget
   that breaks in the app looks fine there.

Edit the harness's `SCENARIOS` to match the widget: the shapes that break layout
(empty, one item, very many, very long text) plus one worst case with everything on
at once. When the user is fine-tuning a layout, add controls that re-send `init`
with the values they're adjusting, and a "Copy settings" button whose output they
paste back to you, so you can bake the values in as defaults. If the harness says
**reduced motion is ON**, a widget that respects it won't animate; that isn't a bug.

## Deploying

```bash
og widget deploy <name> --description "<one line>"   # reads ./widgets/<name>/index.html
og widget deploy <name> --file page.html
og widget prune [name]
og widget delete <name>
```

Names are lower-case letters and digits, starting with a letter, at most 40
characters: no `-`, because the app calls the plugin by name like a function.
Opening the deployed URL in a browser downloads the page instead of running it;
only an app runs a widget, inside its sandbox, so test in the harness. You need
to be signed in (`og login`); any account may deploy one.

The first deploy of a name needs `--description` (one line on what the widget
does) and a `--param name="what it means"` per parameter the page reads: search
shows both. Later deploys keep them unless you pass them again.

## Versions

Every deploy is a new numbered version (`Deployed widget "<name>" as version 3`),
kept alongside the earlier ones. An app loads the version its plugin's
`widgetVersion` names, so a deploy changes no app until a config pins it:

1. Deploy the change.
2. Set `widgetVersion` to the new number in the app's draft, and publish the draft.
3. Check the draft; the live app still loads the old version.
4. Promote. The live app switches.

Roll back by pinning an earlier number. Keep the widget's name; a change never
needs a new one. A plugin with no `widgetVersion` loads the latest deploy at
once, on every app's next reload.

`og widget prune` removes every version that isn't the latest and that no app's
live version or draft pins (`og widget prune <name>` does one widget). Each
deploy prunes the widget it deployed, and nothing an app loads is ever removed.
Publishing refuses a pin to a version that's gone.

`og widget delete <name>` removes the widget and every version, and is refused
while any app's live version or draft uses it; the refusal names those apps.
Take the plugin out of each one and publish first.
