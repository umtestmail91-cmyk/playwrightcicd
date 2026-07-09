import type { Locator, Page } from '@playwright/test';

export default class BlazeDemoResultPagePOM {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    getFlightButton(btnIndex: number): Locator {
        return this.page.locator(`tbody tr:nth-child(${btnIndex}) td input`);
    }
}