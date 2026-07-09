import { test, expect } from '@playwright/test';

test('eshopDelivery @delivery', async ({ page, context }) => {
  //Adding Details for delivery 1 item
  const myCrmOrderId = "2606000163655876"; // <---- Delivery Order ID
  
  //Open Zsmrt & Login
  await page.goto('https://uportaltest02.umnet.com:863/portal-web/');
  await page.getByRole('textbox', { name: 'Sign In ID' }).click();
  await page.getByPlaceholder(' ', { exact: true }).fill('admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.locator('#inputPasswd').fill('Uportal!123');
  await page.locator('.form-eyes-password-show').click();
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'OK' }).click();
  await page.locator('span').first().click();

  //Search API Test Tab
  await page.getByPlaceholder('Search Keyword').click();
  await page.getByPlaceholder('Search Keyword').fill('API Test');
  await page.locator('#searchMenuButton').click();
  await page.getByText('- API Test').click();

  await page.locator('iframe').contentFrame().locator('span').nth(1).click();
  await page.locator('iframe').contentFrame().locator('#rc_select_0').fill('updatedelivery');
  await page.locator('iframe').contentFrame().locator('#rc_select_0').press('Enter');
  await page.locator('iframe').contentFrame().getByRole('listitem').filter({ hasText: '508updateDeliveryupdateDelivery1.0COC/UM' }).click();
  await page.locator('iframe').contentFrame().locator('div').filter({ hasText: /^Invocation APP$/ }).nth(1).click();
  await page.locator('iframe').contentFrame().locator('#appCode > .ant-select > .ant-select-selector > .ant-select-selection-item').click();
  await page.locator('iframe').contentFrame().getByText('3PL').first().click();
  await page.locator('iframe').contentFrame().getByText('Authorization').click();

  await page.locator('iframe').contentFrame().getByText('{ "access_token": "').click();

  // --- STEP 1: The Clipboard Strategy ---
  // 1. Give Playwright security permission to read your clipboard
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);

  // 2. Click the exact copy button you found in your screenshot!
  await page.locator('iframe').contentFrame().locator('#authorization').getByRole('button', { name: 'copy' }).click();
  //await page.locator('#authorization').getByRole('button', { name: 'copy' }).click();

  // 3. Read the text directly out of the computer's clipboard
  const extractedToken = await page.evaluate(() => navigator.clipboard.readText());

  // --- STEP 2: Generate the Dates and the New API ---
  // Generate current date/time
  const now = new Date();
  const YYYY = now.getFullYear();
  const MM = String(now.getMonth() + 1).padStart(2, '0'); // Remember the +1!
  const DD = String(now.getDate()).padStart(2, '0');
  const HH = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const SS = String(now.getSeconds()).padStart(2, '0');

  // Format: 2025-05-23 14:27:41
  const currentDeliveryDate = `${YYYY}-${MM}-${DD} ${HH}:${mm}:${SS}`;

  // Format: YYYYMMDDHHMMSS + 0 ==> FOR msgId First RUN
  const currentMsgId1 = `${YYYY}${MM}${DD}${HH}${mm}${SS}0`;

  // Format: YYYYMMDDHHMMSS + 1 ==> FOR msgId Second RUN
  const currentMsgId2 = `${YYYY}${MM}${DD}${HH}${mm}${SS}1`;

  // API payload FOR First RUN
  const ApiPayload1 = {
    "access_token": extractedToken, // Token from Step 1
    "method": "updateDelivery",
    "version": "1.0",
    "content": {
      "crmOrderId": myCrmOrderId, // Value from top of script
      "deliveryDate": currentDeliveryDate,
      "channel": "3PL",
      "deliveryStatus": "IT",
      "courierName": "shunfeng",
      "courierTrackingNo": "sf0000000120",
      "courierTrackingUrl": "https://www.gdexpress.com/malaysia/e-tracking",
      "externalDoNo": "3pl0000001012",
      "msgId": currentMsgId1,
      "items": [
        {
          "skuCode": 16273, // Value from top of script
          "serialNo": 72837222, // Value from top of script
          "quantity": 1
        }
      ]
    }
  };

  // API payload FOR Second RUN
  const ApiPayload2 = {
    "access_token": extractedToken, // Token from Step 1
    "method": "updateDelivery",
    "version": "1.0",
    "content": {
      "crmOrderId": myCrmOrderId, // Value from top of script
      "deliveryDate": currentDeliveryDate,
      "channel": "3PL",
      "deliveryStatus": "C1",
      "courierName": "shunfeng",
      "courierTrackingNo": "sf0000000120",
      "courierTrackingUrl": "https://www.gdexpress.com/malaysia/e-tracking",
      "externalDoNo": "3pl0000001012",
      "msgId": currentMsgId2,
      "items": [
        {
          "skuCode": 273827, // Value from top of script
          "serialNo": 82983743, // Value from top of script
          "quantity": 1
        }
      ]
    }
  };

  // Convert the Object back into a formatted JSON string 
  // (The 'null, 2' adds nice spacing/indentation so it looks good in the UI)
  const ApiText1 = JSON.stringify(ApiPayload1, null, 2);

  // --- STEP 3: Add the new API and Click OK ---
  // Clear the box and fill it with the new payload
  await page.locator('iframe').contentFrame().getByText('{ "access_token": "').click();
  
  // 2. Select all existing text inside the box
  await page.keyboard.press('Control+A');

  // 3. Delete the old text
  await page.keyboard.press('Backspace');

  // 4. Paste the new JSON data into the box
  await page.keyboard.insertText(ApiText1);
  await page.locator('iframe').contentFrame().getByText('Format', { exact: true }).click();
  
  // Click the OK button
  await page.locator('iframe').contentFrame().getByRole('button', { name: 'link API Test' }).click();
  console.log("✅ API successfully 1:", ApiText1);

  // 1. Your click action
  await page.locator('iframe').contentFrame().getByLabel('Body').getByText('Copy').click();

  // 2. Read clipboard into a const
  const copiedText1 = await page.evaluate(() => navigator.clipboard.readText());

  // 3. Display in console
  console.log("✅ Display API:", copiedText1);

  // Convert the Object back into a formatted JSON string 
  // (The 'null, 2' adds nice spacing/indentation so it looks good in the UI)
  const ApiText2 = JSON.stringify(ApiPayload2, null, 2);

  // --- STEP 3: Add the new API and Click OK ---
  // Clear the box and fill it with the new payload
  await page.locator('iframe').contentFrame().getByText('{ "access_token": "').click();
  
  // 2. Select all existing text inside the box
  await page.keyboard.press('Control+A');

  // 3. Delete the old text
  await page.keyboard.press('Backspace');

  // 4. Paste the new JSON data into the box
  await page.keyboard.insertText(ApiText2);
  await page.locator('iframe').contentFrame().getByText('Format', { exact: true }).click();
  
  // Click the OK button
  await page.locator('iframe').contentFrame().getByRole('button', { name: 'link API Test' }).click();
  console.log("✅ API successfully 2:", ApiText2);

  // 1. Your click action
  await page.locator('iframe').contentFrame().getByLabel('Body').getByText('Copy').click();

  // 2. Read clipboard into a const
  const copiedText2 = await page.evaluate(() => navigator.clipboard.readText());

  // 3. Display in console
  console.log("✅ Display API 2:", copiedText2);
});