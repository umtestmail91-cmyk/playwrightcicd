//--- ni nak tgk yg mne link ni ada kotak rangkaian pencarian

import { test, expect } from '@playwright/test';

test('TestCase5', async ({ page }) => {
    await page.goto("https://jqueryui.com/spinner/")
    await page.waitForTimeout(2000)

    const frame = await page.frameLocator(".demo-frame")
    await frame.locator(".ui-spinner-up").click()

    await page.waitForTimeout(2000)
    await expect(frame.locator("#spinner")).toHaveAttribute("aria-valuenow", "1")
})