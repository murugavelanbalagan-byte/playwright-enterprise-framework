import { test, expect } from '@playwright/test';

const apiBaseUrl = 'https://jsonplaceholder.typicode.com';

test.describe('Users API', () => {
  test('retrieve an existing user', async ({ request }) => {
    const response = await request.get(`${apiBaseUrl}/users/1`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.name).toBeTruthy();
    expect(body.email).toContain('@');
  });

  test('create a user resource', async ({ request }) => {
    const payload = {
      name: 'Portfolio Test User',
      username: 'portfolio_user',
      email: 'portfolio@example.com'
    };

    const response = await request.post(`${apiBaseUrl}/users`, {
      data: payload
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.name).toBe(payload.name);
    expect(body.username).toBe(payload.username);
  });

  test('unknown resource returns 404', async ({ request }) => {
    const response = await request.get(`${apiBaseUrl}/users/999999`);

    expect(response.status()).toBe(404);
  });
});
