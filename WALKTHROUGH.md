# Project Walkthrough

This short recording shows the live Introduction to Python presentation, runs example code in the slide deck, and navigates to the functions-and-lists lesson.

[![Watch the Python presentation walkthrough](walkthrough/python-intro-preview.png)](walkthrough/python-intro-walkthrough.webm)

[Open or download the video](walkthrough/python-intro-walkthrough.webm)

## What the recording shows

- The presentation landing page and six-slide deck.
- Running the “Hello, World!” example and seeing its output.
- Navigating to the functions-and-lists lesson and running its example.

## Re-recording

`walkthrough/record_walkthrough.js` contains the Playwright scenario used to produce the recording. To record it again, install Playwright and its Chromium browser, then run:

```bash
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node walkthrough/record_walkthrough.js
```
