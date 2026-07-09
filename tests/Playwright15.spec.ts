import { test, expect } from '@playwright/test';

test('IPAPI.co - GET Request', async ({ request }) => {
  await request.get('https://ipapi.co/8.8.8.8/json/')
   .then(async (response) => {
      expect(response.status()).toBe(200);
      const responseBody = await response.json();
      const responseHeader = response.headers();
      expect(responseBody).toHaveProperty('country', 'US');
      expect(responseHeader).toHaveProperty('server', 'cloudflare');
  })
})