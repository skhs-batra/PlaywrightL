import { test, expect, devices } from '@playwright/test';

test.describe('testing diff devices', () => {

  test('Full size desktop', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      locale: 'de-DE',
      timezoneId: 'Europe/Berlin',
      geolocation: { latitude: 52.52, longitude: 13.405 },
      permissions: ['geolocation'],
    });

    const page = await context.newPage();
    await page.goto('https://app.vwo.com/#login');
    await expect(page).toHaveURL(/login/);
    await context.close();
  });

  test('Mobile Device', async ({ browser }) => {
    const device = devices['Galaxy Z Flip 7'];
    expect(device, 'Device name not found in devices list').toBeDefined();

    const context = await browser.newContext({ ...device });
    const page = await context.newPage();
    await page.goto('https://app.vwo.com/#login');
    await expect(page).toHaveURL(/login/);
    await context.close();
  });

});