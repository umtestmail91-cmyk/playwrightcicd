import { test, expect } from '@playwright/test'

test('TestCase18', async ({ page }) => {
    await page.goto('/')
    await page.waitForTimeout(5000)
})