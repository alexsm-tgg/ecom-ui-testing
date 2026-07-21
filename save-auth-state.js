const path = require('path');
const { launchStealthBrowser, newStealthContext } = require('./browser-utils'); 
const STORAGE_STATE_PATH = path.join(__dirname, 'shopify-auth.json');
const START_URL = 'https://shopifydev.thegoodguys.com.au';
 
(async () => {
  const browser = await launchStealthBrowser({ headless: false });
  const context = await newStealthContext(browser);
  const page = await context.newPage();
 
  // go
  await page.goto(START_URL);
 
  console.log('\nA browser window has opened.');
  console.log('Log in to Shopify manually (including 2FA if prompted).');
  console.log('Once you land on your admin dashboard, come back here and press ENTER.\n');

  // wait
  await new Promise((resolve) => {
    process.stdin.once('data', () => resolve());
  });
 
  await context.storageState({ path: STORAGE_STATE_PATH });
  console.log(`Session saved to ${STORAGE_STATE_PATH}`);
 
  await browser.close();
  process.exit(0);
})();
 