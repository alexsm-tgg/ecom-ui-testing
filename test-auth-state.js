const path = require('path');
const fs = require('fs');
const { launchStealthBrowser, newStealthContext } = require('./browser-utils');
const STORAGE_STATE_PATH = path.join(__dirname, 'shopify-auth.json');
const ADMIN_URL = 'https://shopifydev.thegoodguys.com.au';
 
(async () => {
  if (!fs.existsSync(STORAGE_STATE_PATH)) {
    console.error(`No saved session found at ${STORAGE_STATE_PATH}. Run save-auth-state.js first.`);
    process.exit(1);
  }
 
  const browser = await launchStealthBrowser({ headless: false });
  const context = await newStealthContext(browser, { storageState: STORAGE_STATE_PATH });
  const page = await context.newPage();
 
  await page.goto(ADMIN_URL);
  await page.waitForLoadState('networkidle');
 
  const currentUrl = page.url();
  const bouncedToLogin = currentUrl.includes('accounts.shopify.com') || currentUrl.includes('/login');
 
  if (bouncedToLogin) {
    console.log('Session appears invalid or expired - redirected to login:');
    console.log(currentUrl);
  } else {
    console.log('Session is valid. Logged in and currently on:');
    console.log(currentUrl);
  }
 
  await page.waitForTimeout(5000);
  await browser.close();
})();