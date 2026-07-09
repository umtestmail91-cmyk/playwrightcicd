import { test, expect } from '@playwright/test';
import HomePagePOM  from '../Pages/BlazeDemoHomePagePOM';

// Slow down each browser action so the flow is easier to watch.
test.use({
    launchOptions: {
        slowMo: 700
    }
});

declare const require: (moduleName: string) => any;

const fs: { readFileSync: (filePath: string, encoding: string) => string } = require('fs');

type CityPair = {
    fromCity: string;
    toCity: string;
};

// Load raw test data from CSV file.
const csvContent = fs.readFileSync('Data/Cities.csv', 'utf-8');

// Map known CSV typos to valid city names used in the UI dropdown.
const cityAliases: Record<string, string> = {
    'Mexsico City': 'Mexico City'
};

const normalizeCityName = (city: string): string => cityAliases[city] ?? city;

// Convert CSV rows into typed test data objects.
const cityPairs: CityPair[] = csvContent
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => line.replace(/;$/, ''))
    .map((line) => {
        const [fromCity, toCity] = line.split(',').map((value) => value.trim());
        return { fromCity, toCity };
    })
    .filter((item) => item.fromCity && item.toCity);

// Create one Playwright test per city pair from the CSV data.
for (const { fromCity, toCity } of cityPairs) {
    test(`search flights from ${fromCity} to ${toCity}`, async ({ page }) => {
        await page.goto('https://blazedemo.com/');
        await page.waitForTimeout(1000);

        // Normalize values before selecting dropdown options.
        const effectiveFromCity = normalizeCityName(fromCity);
        const effectiveToCity = normalizeCityName(toCity);

        const homePage = new HomePagePOM(page);
        await homePage.getFromCityListbox().selectOption(effectiveFromCity);
        await page.waitForTimeout(800);
        await homePage.getToCityListbox().selectOption(effectiveToCity);
        await page.waitForTimeout(800);
        await homePage.getFindFlightsButton().click();
        await page.waitForTimeout(1200);

        await expect(page.locator('body')).toContainText(`Flights from ${effectiveFromCity} to ${effectiveToCity}:`);
        await page.waitForTimeout(2000); // Wait for 2 seconds to observe the result before the next test runs.
    });
}

// Quick sanity check to ensure CSV produced at least one dataset.
test('cities data is loaded from CSV', async () => {
    expect(cityPairs.length).toBeGreaterThan(0);
});