// Import the Playwright test function and assertion helpers.
import { test, expect } from '@playwright/test';

// Create a test case named clearly to describe what is being validated.
test('Validate Amazon homepage and search flow', async ({ page }) => {
	// Open the Amazon homepage and wait for the initial HTML document to be ready.
	await page.goto('https://www.amazon.com/', { waitUntil: 'domcontentloaded' });

	// Create a list of common first-visit popup buttons Amazon can show.
	const popupCandidates = [
		// Match a visible button that contains Continue shopping text.
		page.getByRole('button', { name: /continue shopping/i }).first(),
		// Match a more generic Continue button if the text differs by locale.
		page.getByRole('button', { name: /^continue$/i }).first(),
		// Match Amazon cookie consent accept button when present.
		page.locator('#sp-cc-accept').first(),
	];

	// Track whether any popup was handled so we can wait for page to settle once.
	let popupHandled = false;

	// Iterate through each known popup candidate and click the first one that appears.
	for (const candidate of popupCandidates) {
		// Check visibility with a short timeout and convert any timeout error to false.
		const isVisible = await candidate.isVisible({ timeout: 2500 }).catch(() => false);

		// Click the candidate if it is visible on the current page.
		if (isVisible) {
			// Click the popup button to dismiss the blocking layer.
			await candidate.click();
			// Mark that we handled a popup to perform one stabilization wait afterward.
			popupHandled = true;
			// Exit the loop after the first successful click.
			break;
		}
	}

	// Wait for network to become idle only when a popup interaction happened.
	if (popupHandled) {
		// Give the page a deterministic settle point after closing the popup.
		await page.waitForLoadState('networkidle');
	}
  
	// Verify that the current URL belongs to amazon.com.
	await expect(page).toHaveURL(/amazon\.com/);

	// Verify that the document body exists to confirm page content is actually rendered.
	await expect(page.locator('body')).toBeVisible();

	// Create a locator for the Amazon logo in the top navigation area.
	const amazonLogo = page.locator('#nav-logo, #nav-logo-sprites');

	// Assert that at least one matching logo element is visible to the user.
	await expect(amazonLogo.first()).toBeVisible();

	// Create a locator for the main search input field.
	const searchBox = page.locator('#twotabsearchtextbox');

	// Assert that the search input is visible before interacting with it.
	await expect(searchBox).toBeVisible();

	// Fill the search input with a sample keyword.
	await searchBox.fill('playwright book');

	// Submit the search using the Enter key.
	await searchBox.press('Enter');

	// Verify that the URL contains the search query parameter after submission.
	await expect(page).toHaveURL(/k=playwright\+book|k=playwright%20book/);

	// Create a locator for search result cards on the results page.
	const searchResults = page.locator('div[data-component-type="s-search-result"]');

	// Assert that at least the first search result becomes visible.
	await expect(searchResults.first()).toBeVisible({ timeout: 15000 });
});
