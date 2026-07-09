//----- Doing AI with GPT thingg -----
import { test, expect } from '@playwright/test';

test('Search flights from Portland to Rome and validate 5 flights are displayed', async ({ page }) => {
  // Navigate to BlazeDemo
  await page.goto('https://blazedemo.com');

  // Select departure and destination cities
  await page.selectOption('select[name="fromPort"]', 'Portland');
  await page.selectOption('select[name="toPort"]', 'Rome');

  // Click "Find Flights"
  await page.locator('input[type="submit"]').click();

  // Verify navigation to reserve page
  await expect(page).toHaveURL(/reserve\.php/);

  // Locate all flight rows in the results table
  const flightRows = page.locator('table tbody tr');

  // Validate exactly 5 flights are displayed
  await expect(flightRows).toHaveCount(5);
});