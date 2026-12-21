# Gazeport

**Control a trading terminal with your eyes and facial expressions.** Gazeport is a desktop Chromium extension for people who find a mouse, keyboard or touchscreen difficult to use. Look left or right to browse visible controls on an Axiom or GMGN token page. Make one expression to review a selection and another to activate it.

**It works in hands-on testing.** The project owner tested Gazeport and confirmed it worked on their setup. Automated Chromium tests also passed against local examples of both terminal layouts. The owner's report doesn't specify a terminal or a filled order. The automated tests don't submit real trades.

> **Start in Training.** You can practice the complete gesture sequence without sending a click. In Live mode, a single click can immediately spend funds or sell tokens. Gazeport cannot undo a click or verify that an order filled.

[Use cases](#use-cases) · [Install](#install) · [First session](#first-session) · [Gesture reference](#gesture-reference) · [Live controls](#live-controls) · [Troubleshooting](#troubleshooting) · [Testing](#testing)

## Use cases

| Situation | How Gazeport can help | What to plan for |
| --- | --- | --- |
| Limited hand or arm movement | Browse a list of visible actions without moving a pointer between small targets. | Set up the page and camera first, independently or with assistance. |
| Tremor or difficulty clicking precisely | Hold a direction to move one item at a time. Review the label before activating it. | Reliable eye movements and two distinct facial expressions are required. |
| Hand fatigue or temporary injury | Use gestures for repeated navigation and preset selection during a session. | Take breaks if holding expressions or looking sideways becomes tiring. |
| Difficulty with a particular expression | Assign raised brows in place of a smile or an open mouth. | Test both gestures separately. A gesture you make while speaking may be a poor choice. |
| Assisted setup | A helper can position the camera and arrange the windows, then step out of view. The person using Gazeport controls each selection. | Keep credentials and wallet approvals private. A second visible face interrupts tracking. |
| Accessibility evaluation | Rehearse navigation, review, cancellation and confirmation in Training without changing the terminal. | Training does not simulate balances, prices or fills. |

### What hands-free means here

Once the session is set up, you can use your eyes and face to cycle through detected controls, select presets, cancel a review and send a click. You don't have to point your eyes at the actual button. Think of left and right as **previous** and **next** in a list.

Gazeport doesn't choose tokens or decide when to trade. Opening the page, signing in, starting the camera, changing modes, scrolling, typing custom amounts and handling separate wallet prompts still require another input method or assistance. If you need eye-only input without facial expressions, this version requires two expressions to activate a control.

## Install

You need a desktop Chromium browser that allows unpacked extensions, a webcam and a visible trading panel. No microphone, Gazeport account, API key or seed phrase is required.

### Build from GitHub

Install Node.js 24 with npm. Open a terminal and run these commands.

```sh
git clone https://github.com/gibsondevs/gazeport.git
cd gazeport
npm ci
npm run build
```

Without Git, choose **Code → Download ZIP** on GitHub, extract the archive, open a terminal in the folder containing `package.json` and run the last two commands. The GitHub source ZIP needs this build step. If you already have a built extension ZIP containing `manifest.json`, extract it and skip the build.

### Load the extension

1. In Chrome, open `chrome://extensions`.
2. Enable **Developer mode** and select **Load unpacked**.
3. Choose the generated **dist** folder, or the extracted extension folder containing `manifest.json`. Keep that folder in place.
4. Pin **Gazeport** from the browser's Extensions menu.
5. Reload any Axiom or GMGN tabs that were already open.

### Pick a page

| Terminal | Where to open Gazeport | Example path pattern |
| --- | --- | --- |
| [Axiom](https://axiom.trade/) | Open an individual token's trading page. | `https://axiom.trade/meme/<id>` |
| [GMGN](https://gmgn.ai/) | Choose the chain, then open a token detail page. | `https://gmgn.ai/<chain>/token/<address>` |

Use the English interface. Keep the desired controls on screen, close menus covering them and avoid multiple trading widgets with identical labels. The extension reads the tab from which you opened it. If you change tokens or tabs, close the panel and reopen it from the intended page.

## First session

### 1. Arrange the screen and camera

Put the camera near eye level with light falling on your face. Keep only one face in view. Open Gazeport from the toolbar and place its window beside the trading panel. Keep the token tab visible in its own browser window and the **Gazeport window focused**. Switching focus stops active tracking.

Check the site name, page URL and selected label in the panel. Leave **Send live clicks** unchecked. Verify the header says **TRAINING**.

### 2. Choose two expressions

Use the **Review** and **Confirm** menus before starting. Each offers **Smile**, **Open mouth** and **Raise brows**. Choose different expressions you can hold comfortably and release independently. For example, try raised brows for review and a smile for confirmation if opening your mouth is uncomfortable.

### 3. Calibrate

Select **Start tracking** and allow camera access. Follow the prompts in order. Keep your head as still as comfortably possible.

1. Look straight ahead for about two seconds.
2. Look far left with your eyes for about two seconds.
3. Look far right with your eyes for about two seconds.
4. Face forward, relax both expressions and wait for **Ready**.

The tracker learns your horizontal gaze range for this session. If you move the camera or change seating position, stop and start again to recalibrate. Never strain to reach a target.

### 4. Practice cancelling first

Look right until the item changes. Return to center and wait for **Ready**. Smile until review opens. Relax at center again, then look left or right until the review closes. You should return to the selection without activating it.

### 5. Practice confirming

Review a label again. Relax at center and wait for **Ready**, then hold your mouth open while looking forward. Watch the progress bar. **Training complete · no click sent** means the sequence finished. The page should be unchanged. If you reassigned the gestures, use your chosen expressions instead.

Practice both directions, cancellation and confirmation several times. Check that ordinary pauses, speech and resting expressions don't cause unwanted selections. Stay in Training if recognition is inconsistent.

## Gesture reference

Return to center with a relaxed face for **at least 0.55 seconds before every action**, including cancellation. A held expression won't repeat the same action continuously. Timings are fixed in this version.

| Action | Default input | Hold time |
| --- | --- | --- |
| Previous item | Look left | 0.75 s |
| Next item | Look right | 0.75 s |
| Open review | Smile while centered | 1.1 s |
| Cancel during review | Look left or right after relaxing | 0.55 s |
| Confirm during review | Open mouth while centered after relaxing | 1.7 s |
| Let review expire | Leave confirmation unfinished | 10.5 s from review opening |
| Stop tracking | Press Escape in the panel, select Stop or move focus away | Immediate during tracking |

Navigation wraps around at either end. The order comes from the page structure, so the next item may be above or below the one you expected. Read the large label after every movement.

## Live controls

**Before switching modes**, check the actual terminal for the chain, token address, active wallet, order type, amount, fees, slippage and quick-trade settings. The numbers in Gazeport are visible numeric fields from the page. They can include unrelated values and don't establish what a trade will cost.

1. Select **Stop**, check **Send live clicks** and verify **LIVE** in the header.
2. Start tracking and recalibrate. Changing the mode or expressions requires stopping first.
3. Browse to the desired label. Verify what that exact control does on the terminal. If its meaning is unclear, stop.
4. Use the review gesture. Check the selected label again. If anything is wrong, cancel or let the timer expire.
5. Relax at center until ready. Hold the confirmation gesture to send **one click**.
6. Check the terminal and order history. **Click sent** only means Gazeport invoked the control. A site can ignore the click, show a prompt, reject an order or execute it immediately. Never repeat an uncertain action before checking the outcome.

After a successful click the panel waits about 1.6 seconds, rescans and selects the first item. Read the selection again before continuing. **Stop does not uncheck Live.** Uncheck it while stopped or close and reopen the extension to return to Training.

### Example workflows

- **Separate buy controls.** If Buy only changes the order side, activate it, verify the panel changed, then select an amount preset. Review the resulting order on the terminal before activating a separate submission button. Each activation requires its own review and confirmation.
- **Percentage sell.** If Sell opens a separate form, check the token balance and the meaning of each percentage. A label such as 25% may select a size or submit immediately. Only continue to another button if the terminal still requires submission.
- **Quick or instant actions.** Treat an instant button or preset as the final order action. There may be no additional wallet prompt. If the result is unclear, stop and inspect order history.
- **Change your mind.** During review, relax and look to either side or wait for expiry. Once a click has been sent, cancellation in Gazeport cannot reverse it.

## What the extension checks

The reader looks for visible buttons and certain clickable elements with short English labels such as Buy, Sell, Market, Max, Half, percentages and numeric presets. Some unlabeled icons, custom widgets, translated controls and off-screen elements won't appear. Unrelated numeric buttons may appear.

Live review rejects duplicate labels and changed lists. Before clicking, the extension compares the URL, detected labels, visible numeric fields, selected control attributes and original page element. It rejects an expired or reused confirmation. Losing face detection, a second face, a detected eye closure or a camera delay can cancel a review.

These checks cannot reliably detect changes in wallet, token identity, price, fees or order meaning. Facial gestures are an input method, not identity verification. Keep the panel closed when someone else is using the computer.

## Troubleshooting

| Symptom | What to try |
| --- | --- |
| Start is disabled or no controls appear | Reload the terminal after installation. Open a supported token page, bring the English trade panel into view and reopen Gazeport. |
| Camera access denied or device missing | Check browser and operating system camera permissions. Close other camera apps, reconnect the camera and restart the panel. |
| Need one face with eyes open | Keep other people out of frame, reduce glare and make sure both eyes are visible. A blink can interrupt a hold. |
| Calibration keeps restarting | Keep the head steady and move the eyes in the prompted order. Reposition the camera if the three positions are hard to distinguish. |
| Progress never completes | Relax at center until Ready. Hold only one expression at a time. Try a different pair if the two overlap. |
| Review disappears | Avoid side glances while confirming. Check for camera delays, eye closure or expiry. Start a fresh review after verifying the selection. |
| Duplicate or changed control | Close extra trade widgets and inspect the new list. Training can rehearse a label that Live rejects. |
| Tracking stops when checking the page | Keep the windows side by side. Look at the terminal without clicking it. Restart tracking if focus changed. |
| Click sent but no visible result | Check prompts, open orders and trade history before doing anything else. Some sites require direct user input. |
| Need to stop without a keyboard | Let the review expire without confirming. This cancels only that review. Arrange an accessible way to stop tracking or close the window before using Live. |

## Privacy and permissions

Video is processed in the extension window using the bundled [MediaPipe face model](https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task). Gazeport requests video only. It doesn't save camera frames or calibration profiles. Stopping releases the camera. Extension page connections are restricted to the extension itself.

The [manifest](src/manifest.json) installs a content script on `https://axiom.trade/*` and `https://gmgn.ai/*`. The panel displays the current URL, control labels and numeric inputs. Keep these details private when sharing screenshots. Gazeport doesn't request private keys or sign transactions. Your trading site and wallet continue to handle account access and execution.

## Update or remove

For a Git installation, run `git pull --ff-only`, `npm ci` and `npm run build` in the project folder. Reload the extension at `chrome://extensions`, refresh the trading page and repeat Training. To uninstall, close the panel and choose **Remove** on the extension card.

## Testing

Run from the repository root after installing dependencies.

```sh
npm test
npm run build
npx playwright-core install chromium --no-shell
node browser.mjs
```

| Check | Coverage |
| --- | --- |
| [Gesture tests](test.mjs) | Neutral reset, held gestures, interrupted holds, missing or multiple faces |
| [Browser tests](browser.mjs) | Local pages at intercepted Axiom and GMGN URLs, synthetic camera startup, early confirmation, stale inputs, duplicate labels, single click and replay rejection |
| Hands-on verification | The project owner reports success on their setup. Results can vary by camera, user and terminal version. |

The synthetic webcam contains no human face. Browser tests exercise the control bridge separately from gesture recognition. Both public terminals presented automated security checks during development, so these tests don't establish compatibility with every authenticated layout.

For a reproducible issue, include the browser version, operating system, terminal, mode, selected label, expected result and observed status. Omit wallet addresses, private links, balances, face recordings, recovery phrases and credentials.
