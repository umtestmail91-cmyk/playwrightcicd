import { test, expect } from '@playwright/test';
import HomePagePOM  from '../Pages/BlazeDemoHomePagePOM';
import ResultPagePOM  from '../Pages/BlazeDemoResultPagePOM';
import PurchasePagePOM  from '../Pages/BlazeDemoPurchasePagePOM';
import ConfirmationPagePOM  from '../Pages/BlazeDemoConfrimationPagePOM';

test('testcase13', async ({ page }) => {
  await page.goto('https://blazedemo.com/');
  const homePage = new HomePagePOM(page);

  await expect(homePage.getFindFlightsButton()).toBeVisible();

  await homePage.getFromCityListbox().selectOption('Boston');
  await homePage.getToCityListbox().selectOption('Berlin');
  await homePage.getFindFlightsButton().click();
  
  const resultPage = new ResultPagePOM(page);
  await resultPage.getFlightButton(1).click();

  const purchasePage = new PurchasePagePOM(page);
  await purchasePage.getNameTextbox().fill('John Doe');
  await purchasePage.getAddressTextbox().fill('123 Main St');
  await purchasePage.getCityTextbox().fill('Boston');
  await purchasePage.getStateTextbox().fill('MA');
  await purchasePage.getZipCodeTextbox().fill('02101');
  await purchasePage.getCardTypeDropdown().selectOption('Visa');
  await purchasePage.getCreditCardNumberTextbox().fill('4111111111111111');
  await purchasePage.getCreditCardMonthTextbox().fill('12');
  await purchasePage.getCreditCardYearTextbox().fill('2024');
  await purchasePage.getNameOnCardTextbox().fill('John Doe');
  await purchasePage.getRememberMeCheckbox().check();
  await purchasePage.getPurchaseFlightButton().click();

  const confirmationPage = new ConfirmationPagePOM(page);
  await expect(confirmationPage.getThankYouHeading()).toBeVisible();
  await page.waitForTimeout(5000);  

});