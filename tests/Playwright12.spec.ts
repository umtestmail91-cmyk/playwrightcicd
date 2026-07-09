import { test, expect } from '@playwright/test';

test('Search flights from Boston to London on BlazeDemo', async ({ page }) => {
	await page.goto('https://blazedemo.com/', { waitUntil: 'domcontentloaded' });

	await page.selectOption('select[name="fromPort"]', { label: 'Boston' });
	await page.selectOption('select[name="toPort"]', { label: 'London' });

	await page.getByRole('button', { name: 'Find Flights' }).click();

	await expect(page).toHaveURL(/reserve\.php/);
	await expect(page.getByRole('heading', { name: 'Flights from Boston to London:' })).toBeVisible();

	const rows = page.locator('table tbody tr');
	const rowCount = await rows.count();
	expect(rowCount).toBeGreaterThan(0);

	// OPTIONAL SLOW STEP: comment out this line later to run faster.
	await page.waitForTimeout(5000);
	let cheapestRowIndex = 0;
	let cheapestPrice = Number.POSITIVE_INFINITY;

	for (let i = 0; i < rowCount; i++) {
		const priceText = await rows.nth(i).locator('td').nth(5).innerText();
		const numericPrice = Number(priceText.replace(/[^\d.]/g, ''));

		if (!Number.isNaN(numericPrice) && numericPrice < cheapestPrice) {
			cheapestPrice = numericPrice;
			cheapestRowIndex = i;
		}
	}

	await rows.nth(cheapestRowIndex).getByRole('button', { name: 'Choose This Flight' }).click();

	await expect(page).toHaveURL(/purchase\.php/);
	await expect(page.getByRole('heading', { name: /Your flight from .* to .* has been reserved\./ })).toBeVisible();

	// OPTIONAL SLOW STEP: comment out this line later to run faster.
	await page.waitForTimeout(5000);
	await page.locator('#inputName').fill('John Dummy');
	await page.locator('#address').fill('123 Test Street');
	await page.locator('#city').fill('Boston');
	await page.locator('#state').fill('MA');
	await page.locator('#zipCode').fill('02110');
	await page.locator('#cardType').selectOption('visa');
	await page.locator('#creditCardNumber').fill('4111111111111111');
	await page.locator('#creditCardMonth').fill('12');
	await page.locator('#creditCardYear').fill('2030');
	await page.locator('#nameOnCard').fill('JOHN DUMMY');
	await page.locator('#rememberMe').check();

	// OPTIONAL SLOW STEP: comment out this line later to run faster.
	//await page.waitForTimeout(5000);
	await page.getByRole('button', { name: 'Purchase Flight' }).click();

	await expect(page).toHaveURL(/confirmation\.php/);
	await expect(page.getByRole('heading', { name: 'Thank you for your purchase today!' })).toBeVisible();
	await expect(page.locator('table')).toContainText('Id');
	await expect(page.locator('table')).toContainText('Amount');
	await expect(page.locator('table')).toContainText('Card Number');
	await expect(page.locator('table')).toContainText('Status');
	// OPTIONAL SLOW STEP: comment out this line later to run faster.
	await page.waitForTimeout(5000);
});
