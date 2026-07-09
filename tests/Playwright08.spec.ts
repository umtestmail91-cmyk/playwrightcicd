//----- Interacting with Javascript Alerts -----


import { test, expect } from '@playwright/test'

test("TestCase7", async ({page})=>{
    await page.goto("https://blazedemo.com/")
    //await page.waitForTimeout(1000)

    await page.locator('select[name="fromPort"]').selectOption('Portland'); 
    await page.locator('select[name="toPort"]').selectOption('London');

    await page.locator('input[type="submit"]').click()
    //await page.waitForTimeout(1000)
    const flightButtons = page.getByRole('button', { name: 'Choose This Flight' });
    
    if (await flightButtons.count() === 5) {
    console.log("We have 5 Flights")
    } else {
        console.log("Flight is less than 5")
    }


})

