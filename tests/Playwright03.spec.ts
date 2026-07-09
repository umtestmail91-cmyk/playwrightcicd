//--- ni nak tgk yg mne link ni ada kotak rangkaian pencarian

import { test, expect } from '@playwright/test';

test('TestCase2', async ({ page }) => {
    await page.goto('https://amazon.com/')
    await page.locator("#serchDropdownBox").selectOption({"label": "Electronics"})
    await page.locator("#twotabsearchtextbox").fill('laptop')
    await page.locator("#nav-search-submit-button").click()   
    await page.waitForTimeout(5000)
    await page.screenshot({ path: 'screenshot.png' })
})