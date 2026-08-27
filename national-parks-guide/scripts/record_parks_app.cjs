const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Ensure Playwright can be loaded globally
let playwright;
try {
  playwright = require('playwright');
} catch (e) {
  const globalPath = execSync('npm root -g', { encoding: 'utf8' }).trim();
  playwright = require(path.join(globalPath, 'playwright'));
}

const { chromium } = playwright;

const LYRIA_MODEL = 'lyria-002';
const LYRIA_REGION = 'us-central1';

function gcloudValue(cmd) {
  return execSync(cmd, { encoding: 'utf8' }).trim();
}

async function generateMusic({ prompt }) {
  const project = 'qwiklabs-gcp-04-748b3be1100f';
  const token = gcloudValue('gcloud auth print-access-token');

  const url = `https://${LYRIA_REGION}-aiplatform.googleapis.com/v1/projects/${project}/locations/${LYRIA_REGION}/publishers/google/models/${LYRIA_MODEL}:predict`;
  const body = { instances: [{ prompt }], parameters: { sample_count: 1 } };

  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Lyria API returned ${res.status} ${res.statusText}. ${text.slice(0, 400)}`);
  }
  const json = await res.json();
  const pred = json.predictions && json.predictions[0];
  const b64 = pred && (pred.bytesBase64Encoded || pred.audioContent);
  if (!b64) throw new Error('Lyria response contained no audio bytes.');
  return Buffer.from(b64, 'base64');
}

function probeDuration(file) {
  try {
    const out = execSync(
      `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${file}"`,
      { encoding: 'utf8' }
    ).trim();
    const d = parseFloat(out);
    return Number.isFinite(d) ? d : null;
  } catch (e) {
    return null;
  }
}

function muxMusicIntoVideo({ videoPath, wavPath, outPath, volume = 0.6 }) {
  const dur = probeDuration(videoPath);
  if (!dur) throw new Error('Could not determine video duration for music sync.');
  const fadeIn = Math.min(1.0, dur / 4);
  const fadeOutDur = Math.min(2.0, dur / 3);
  const fadeOutStart = Math.max(0, dur - fadeOutDur);
  const af = `afade=t=in:st=0:d=${fadeIn.toFixed(2)},afade=t=out:st=${fadeOutStart.toFixed(2)}:d=${fadeOutDur.toFixed(2)},volume=${volume}`;
  execSync(
    `ffmpeg -y -i "${videoPath}" -stream_loop -1 -i "${wavPath}" ` +
      `-filter:a "${af}" -map 0:v:0 -map 1:a:0 -t ${dur.toFixed(3)} ` +
      `-c:v copy -c:a libopus -b:a 128k -shortest "${outPath}"`,
    { stdio: 'ignore' }
  );
}

(async () => {
  console.log('🚀 Recording Yellowstone National Park End-to-End Field Guide Demo...');

  const outputPath = '/config/Desktop/BuildWithGemini/national_parks_demo.webm';
  const tempDir = fs.mkdtempSync(path.join('/tmp', 'parks_rec_'));
  const rawVideoPath = path.join(tempDir, 'raw.webm');

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    recordVideo: {
      dir: tempDir,
      size: { width: 1280, height: 800 }
    }
  });

  const page = await context.newPage();

  console.log('🌐 Navigating to http://localhost:3002/...');
  await page.goto('http://localhost:3002/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Inject Branded Frame Overlay
  console.log('🎨 Injecting Branded Frame Overlay...');
  await page.evaluate(() => {
    const style = document.createElement('style');
    style.textContent = `
      body::before {
        content: '';
        position: fixed;
        inset: 0;
        border: 10px solid transparent;
        border-image: linear-gradient(135deg, #10b981, #06b6d4, #3b82f6) 1;
        pointer-events: none;
        z-index: 99999;
      }
      .demo-title-pill {
        position: fixed;
        top: 14px;
        right: 20px;
        background: rgba(15, 23, 42, 0.95);
        color: #f8fafc;
        padding: 6px 16px;
        border-radius: 9999px;
        font-family: system-ui, sans-serif;
        font-size: 12px;
        font-weight: 700;
        border: 1px solid #334155;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
        z-index: 100000;
        pointer-events: none;
        display: flex;
        align-items: center;
        gap: 8px;
        letter-spacing: 0.05em;
        text-transform: uppercase;
      }
      .demo-title-pill::before {
        content: '';
        width: 8px;
        height: 8px;
        background-color: #10b981;
        border-radius: 50%;
        box-shadow: 0 0 8px #10b981;
      }
    `;
    document.head.appendChild(style);

    const pill = document.createElement('div');
    pill.className = 'demo-title-pill';
    pill.innerText = 'Yellowstone National Park Guide';
    document.body.appendChild(pill);
  });

  await page.waitForTimeout(1000);

  // 1. Ensure Yellowstone National Park is selected
  console.log('🌲 Step 1: Selecting Yellowstone National Park...');
  const parkSelectorBtn = page.locator('button:has-text("Yellowstone National Park")').first();
  if (!(await parkSelectorBtn.isVisible())) {
    const selectParkBtn = page.locator('button:has-text("Select Park")').first();
    if (await selectParkBtn.isVisible()) {
      await selectParkBtn.click();
      await page.waitForTimeout(500);
      const yellowstoneOption = page.locator('button:has-text("Yellowstone National Park")').first();
      if (await yellowstoneOption.isVisible()) {
        await yellowstoneOption.click();
        await page.waitForTimeout(1000);
      }
    }
  }

  // Explore Overview & Scroll
  console.log('📜 Step 2: Exploring Yellowstone Hero, Stats & Alerts...');
  await page.evaluate(() => window.scrollBy({ top: 320, behavior: 'smooth' }));
  await page.waitForTimeout(2500);
  await page.evaluate(() => window.scrollBy({ top: -320, behavior: 'smooth' }));
  await page.waitForTimeout(1000);

  // 2. Autocomplete Offline Search
  console.log('🔍 Step 3: Autocomplete Offline Search for "Old Faithful"...');
  const searchInput = page.locator('input[placeholder*="Search parks"]');
  await searchInput.click();
  await page.waitForTimeout(300);
  await searchInput.type('Old Faithful', { delay: 60 });
  await page.waitForTimeout(1500);

  console.log('📍 Clicking "Old Faithful Geyser" from search dropdown...');
  const searchResult = page.locator('text=Old Faithful Geyser').first();
  if (await searchResult.isVisible()) {
    await searchResult.click();
  }
  await page.waitForTimeout(2500);

  // 3. Yellowstone Trails & Elevation Profiles
  console.log('🏔️ Step 4: Viewing Yellowstone Trails & Interactive Elevation Profile...');
  const trailsTab = page.locator('button:has-text("Trails")').first();
  if (await trailsTab.isVisible()) {
    await trailsTab.click({ force: true });
    await page.waitForTimeout(1500);
    await page.evaluate(() => window.scrollBy({ top: 280, behavior: 'smooth' }));
    await page.waitForTimeout(3000);
    await page.evaluate(() => window.scrollBy({ top: -280, behavior: 'smooth' }));
    await page.waitForTimeout(1000);
  }

  // 4. GPS Audio Tour Engine & Route Simulator
  console.log('🎙️ Step 5: Testing Yellowstone GPS Audio Tour & Route Simulator...');
  const audioTab = page.locator('button:has-text("Audio Tour")').first();
  if (await audioTab.isVisible()) {
    await audioTab.click({ force: true });
    await page.waitForTimeout(1500);

    const simButton = page.locator('button:has-text("Start Route Simulation")').first();
    if (await simButton.isVisible()) {
      await simButton.click({ force: true });
      console.log('▶️ GPS Route Simulation started for Old Faithful Loop!');
      await page.waitForTimeout(4000);

      // Increase Speed to 2x
      const speed2x = page.locator('button:has-text("2x")').first();
      if (await speed2x.isVisible()) {
        await speed2x.click({ force: true });
        console.log('⏩ Speed increased to 2x');
        await page.waitForTimeout(3000);
      }
    }
  }

  // 5. Yellowstone Itinerary Planner
  console.log('📅 Step 6: Exploring Yellowstone 3-Day Geyser & Wildlife Safari Itinerary...');
  const itineraryTab = page.locator('button:has-text("Itinerary")').first();
  if (await itineraryTab.isVisible()) {
    await itineraryTab.click({ force: true });
    await page.waitForTimeout(1500);
    await page.evaluate(() => window.scrollBy({ top: 280, behavior: 'smooth' }));
    await page.waitForTimeout(3000);
    await page.evaluate(() => window.scrollBy({ top: -280, behavior: 'smooth' }));
    await page.waitForTimeout(1000);
  }

  // 6. Yellowstone Real-Time NPS Service Alerts
  console.log('🚨 Step 7: Viewing Yellowstone Real-time NPS Road Closures & Alerts...');
  const alertsTab = page.locator('button:has-text("Alerts")').first();
  if (await alertsTab.isVisible()) {
    await alertsTab.click({ force: true });
    await page.waitForTimeout(2500);
  }

  // 7. Yellowstone Offline Download Packs
  console.log('💾 Step 8: Checking Yellowstone Offline Map Tile Pack...');
  const offlineTab = page.locator('button:has-text("Offline Download")').first();
  if (await offlineTab.isVisible()) {
    await offlineTab.click({ force: true });
    await page.waitForTimeout(2500);
  }

  // 8. Connection Mode Toggle
  console.log('📶 Step 9: Switching Header to Offline Map Mode...');
  const connectionToggle = page.locator('button[title*="Online Mode"]').first();
  if (await connectionToggle.isVisible()) {
    await connectionToggle.click({ force: true });
    await page.waitForTimeout(2500);
  }

  console.log('🎬 Finalizing screen recording...');
  await page.waitForTimeout(1000);

  const video = page.video();
  await page.close();
  await context.close();
  await browser.close();

  let recPath = '';
  if (video) {
    const videoPath = await video.path();
    recPath = path.join(tempDir, 'recorded.webm');
    fs.copyFileSync(videoPath, recPath);
  }

  // Generate Lyria Upbeat Lo-Fi Music & Mux
  console.log('🎵 Generating Upbeat Lo-Fi Background Music via Lyria (lyria-002)...');
  try {
    const musicBytes = await generateMusic({
      prompt: 'upbeat lo-fi chill hip-hop beat, mellow Rhodes electric piano, relaxing outdoor groove, warm acoustic bass, optimistic vibe'
    });
    const wavPath = path.join(tempDir, 'lyria_music.wav');
    fs.writeFileSync(wavPath, musicBytes);
    console.log('🎶 Muxing upbeat lo-fi music into video with ffmpeg (matched length & fade out)...');
    muxMusicIntoVideo({
      videoPath: recPath,
      wavPath,
      outPath: outputPath,
      volume: 0.6
    });
    console.log(`✅ SUCCESS: Demo video with Upbeat Lo-Fi music saved to ${outputPath}`);
  } catch (e) {
    console.warn(`⚠️ Music generation/muxing skipped (${e.message}); saving raw video.`);
    fs.copyFileSync(recPath, outputPath);
  }

  fs.rmSync(tempDir, { recursive: true, force: true });
})();
