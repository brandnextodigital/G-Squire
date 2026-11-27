const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // Test 1: Mobile Scrolled Navbar & Mobile Hero Form Submit Button (390x844)
  console.log('Testing Mobile View...');
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/artistic-enclave', { waitUntil: 'networkidle2', timeout: 30000 });

  // Mobile Hero Submit button screenshot
  const submitBtn = await page.$('button[type="submit"]');
  if (submitBtn) {
    await submitBtn.screenshot({
      path: path.join(__dirname, '../artifacts_mobile_submit_btn.png')
    });
    console.log('Saved artifacts_mobile_submit_btn.png');
  }

  // Scroll down to trigger isScrolled on mobile navbar
  await page.evaluate(() => window.scrollTo(0, 300));
  await new Promise(r => setTimeout(r, 600));

  // Capture Mobile Scrolled Navbar
  const navbar = await page.$('nav');
  if (navbar) {
    await navbar.screenshot({
      path: path.join(__dirname, '../artifacts_mobile_scrolled_navbar.png')
    });
    console.log('Saved artifacts_mobile_scrolled_navbar.png');
  }

  // Test 2: Location Highlights Desktop (1280x800)
  console.log('Testing Desktop Location Highlights...');
  await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 });
  await page.goto('http://localhost:5173/artistic-enclave#location', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1000));

  // Find Location Highlights container and hover on item 2 (Hospitals & Care)
  const locationSection = await page.$('#location');
  if (locationSection) {
    // Click item 2
    const items = await locationSection.$$('.group.relative.flex');
    if (items.length >= 2) {
      await items[1].click();
      await new Promise(r => setTimeout(r, 800));
    }

    await locationSection.screenshot({
      path: path.join(__dirname, '../artifacts_location_highlights_fixed.png')
    });
    console.log('Saved artifacts_location_highlights_fixed.png');
  }

  // Test 3: Blue Hills Verification (Template 1 safety check)
  console.log('Checking Blue Hills safety...');
  await page.goto('http://localhost:5173/blue-hills', { waitUntil: 'networkidle2', timeout: 30000 });
  await page.screenshot({
    path: path.join(__dirname, '../artifacts_blue_hills_safety_check.png')
  });
  console.log('Saved artifacts_blue_hills_safety_check.png');

  await browser.close();
  console.log('All tests completed successfully!');
})();
