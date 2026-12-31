const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { chromium } = require("playwright");

const videoPath = path.join(__dirname, "python-intro-walkthrough.webm");
const temporaryDirectory = fs.mkdtempSync(
  path.join(os.tmpdir(), "python-intro-walkthrough-"),
);
const viewport = { width: 1280, height: 720 };

async function main() {
  const browser = await chromium.launch(
    process.env.CHROME_EXECUTABLE_PATH
      ? { executablePath: process.env.CHROME_EXECUTABLE_PATH }
      : {},
  );
  const context = await browser.newContext({
    viewport,
    recordVideo: { dir: temporaryDirectory, size: viewport },
  });
  const page = await context.newPage();
  const video = page.video();
  let failure;

  try {
    await page.goto("https://python-intro-project.onrender.com/", {
      waitUntil: "domcontentloaded",
      timeout: 90000,
    });
    await page
      .getByRole("heading", { name: "Introduction to Python" })
      .waitFor({ state: "visible", timeout: 90000 });
    await page.waitForTimeout(1200);
    await page.getByRole("button", { name: "Start Presentation →" }).click();
    await page.getByRole("button", { name: "▶ Run" }).first().click();
    await page.locator("#out-hello.open").waitFor();
    if ((await page.locator("#slideCounter").innerText()) !== "02 / 06") {
      throw new Error("The Hello, World! example did not open on slide 2.");
    }

    await page.waitForTimeout(1500);
    for (let slide = 0; slide < 4; slide += 1) {
      await page.getByRole("button", { name: "Next →" }).click();
    }
    if ((await page.locator("#slideCounter").innerText()) !== "06 / 06") {
      throw new Error("The presentation did not reach its final slide.");
    }
    await page.locator('section[data-slide="5"] button').click();
    await page.locator("#out-func.open").waitFor();
    await page.waitForTimeout(1500);
  } catch (error) {
    failure = error;
  } finally {
    await context.close();
    await browser.close();
  }

  const recordedVideoPath = await video.path();
  fs.copyFileSync(recordedVideoPath, videoPath);
  fs.unlinkSync(recordedVideoPath);
  fs.rmdirSync(temporaryDirectory);

  if (failure) {
    throw failure;
  }
  console.log(`Walkthrough saved to ${videoPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
