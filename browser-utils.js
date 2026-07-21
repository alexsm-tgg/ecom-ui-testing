const { chromium } = require('playwright');

async function launchStealthBrowser({ headless = false } = {}) {
  let browser;
  try {
    browser = await chromium.launch({
      headless,
      channel: 'chrome',
      args: ['--disable-blink-features=AutomationControlled'],
    });
  } catch (err) {
    console.warn('Real Chrome channel not found, falling back to bundled Chromium.');
    console.warn('Run `npx playwright install chrome` to install it.');
    browser = await chromium.launch({
      headless,
      args: ['--disable-blink-features=AutomationControlled'],
    });
  }
  return browser;
}

async function newStealthContext(browser, options = {}) {
  const context = await browser.newContext({
    viewport: { width: 1366, height: 768 },
    locale: 'en-US',
    timezoneId: 'America/New_York',
    ...options,
  });
  return context;
}

module.exports = { launchStealthBrowser, newStealthContext };