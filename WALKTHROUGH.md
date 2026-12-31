# Project Walkthrough

This short recording shows the live Introduction to Python presentation, runs example code in the slide deck, and navigates to the functions-and-lists lesson.

<video src="https://github.com/teja80138/python-intro-project/raw/refs/heads/main/walkthrough/python-intro-walkthrough.webm" controls width="100%">
  Your browser cannot play the embedded video. <a href="walkthrough/python-intro-walkthrough.webm">Open the walkthrough video.</a>
</video>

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
