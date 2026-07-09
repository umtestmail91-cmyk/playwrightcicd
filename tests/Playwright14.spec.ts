import { test, expect } from '@playwright/test';

test('testcase14-RESTAPI-GET', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
  expect(response.status()).toBe(200);
  const responseBody = await response.json();
  expect(responseBody).toHaveProperty('id', 1);
  expect(responseBody).toHaveProperty('title');
  expect(responseBody).toHaveProperty('body');
});

test('testcase14-RESTAPI-POST', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'AI Knowledge',
      body: 'This is a test post created using Playwright REST API testing.',
      userId: 1,
    },
    headers: {
      'Content-type': 'application/json; charset=UTF-8',
    },
  });
  expect(response.status()).toBe(201);
  const responseBody = await response.json();
  expect(responseBody).toHaveProperty('id');
  expect(responseBody).toHaveProperty('title', 'AI Knowledge');
  expect(responseBody).toHaveProperty('body', 'This is a test post created using Playwright REST API testing.');
  expect(responseBody).toHaveProperty('userId', 1);
});

test('TestCase15-RESTAPI-PUT', async ({ request }) => {
  await request.put('https://jsonplaceholder.typicode.com/posts/1', {
    data: {
      title: 'Playwright Test',
      body: 'Training 2026',
      userId: 1
    },
    headers: {
      'Content-type': 'application/json; charset=UTF-8',
    }
  }).then(async (response) => {
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('id');
    expect(responseBody).toHaveProperty('title', 'Playwright Test');
    expect(responseBody).toHaveProperty('body', 'Training 2026');
    expect(responseBody).toHaveProperty('userId', 1);
  })
})

test('TestCase15-RESTAPI-DELETE', async ({ request }) => {
    await request.delete('https://jsonplaceholder.typicode.com/posts/1').then(async (response) => {
      expect(response.status()).toBe(200);
    });
});

