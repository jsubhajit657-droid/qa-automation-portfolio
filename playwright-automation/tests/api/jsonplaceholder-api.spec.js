const { test, expect } = require('@playwright/test');

test.describe('JSONPlaceholder API | Smoke @smoke @regression', () => {
  test('API-GET-001: retrieve a post and validate response contract', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    expect(body).toMatchObject({ userId: 1, id: 1 });
    expect(typeof body.title).toBe('string');
    expect(typeof body.body).toBe('string');
  });

  test('API-GET-002: unknown post returns not found', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/999999');
    expect(response.status()).toBe(404);
  });
});
