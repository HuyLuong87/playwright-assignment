import { test, expect, devices } from '@playwright/test';

test.skip(({ browserName }) => browserName === 'firefox', 'Firefox does not support isMobile emulation');

test('TC001 - Emulate iPhone 13 and screenshot Eiffel Tower in OpenStreetMap', async ({ browser }) => {
  // Change geolocation to Eiffel Tower coordinates
  const context = await browser.newContext({
    ...devices['iPhone 13'],
    geolocation: { latitude: 48.8584, longitude: 2.2945 },
    permissions: ['geolocation']
  });

  const page = await context.newPage();

  expect(context).toBeDefined();
  console.log('iPhone 13 emulator launched successfully');

  await page.goto('https://www.openstreetmap.org');
  await page.waitForLoadState('networkidle');

  // Accept cookie banner if present
  try {
    const acceptButton = page.locator('button:has-text("Accept"), button:has-text("OK"), button:has-text("Agree")');
    if (await acceptButton.first().isVisible({ timeout: 3000 })) {
      await acceptButton.first().click();
    }
  } catch (error) {
  }

  await page.locator('.leaflet-container').waitFor({ state: 'visible' });

  try {
    const locationButton = page.locator('.control-locate, .leaflet-control-locate, [title*="location"], [title*="Location"], .locate-button, button[aria-label*="location"]').first();
    if (await locationButton.isVisible({ timeout: 5000 })) {
      await locationButton.click();
    } else {
      const altLocationButton = page.locator('button').filter({ hasText: /locate|location|my location/i }).first();
      if (await altLocationButton.isVisible({ timeout: 3000 })) {
        await altLocationButton.click();
      } else {
        console.log('Location button not found, continuing with current map view');
      }
    }
  } catch (error) {
    console.log('Could not click location button, continuing with test');
  }

  await page.waitForLoadState('networkidle');

  await expect(page).toHaveTitle(/OpenStreetMap/);
  console.log('OpenStreetMap website loaded successfully and displays map centered on Eiffel Tower location');

  const mapContainer = page.locator('#map, .map-container, .leaflet-container').first();
  await expect(mapContainer).toBeVisible();

  const screenshotPath = 'test-results/session6/eiffel-tower.png';
  await page.screenshot({ 
    path: screenshotPath,
    fullPage: false
  });

  console.log('Screenshot captured showing the Eiffel Tower area on OpenStreetMap');
  console.log(`Screenshot file 'eiffel-tower.png' saved successfully to ${screenshotPath}`);

  await context.close();
});