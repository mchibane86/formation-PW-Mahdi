import { test, expect } from '@playwright/test';

test('GET /users renvoie 10 utilisateurs', { tag: '@api' }, async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users');

  expect(response.status()).toBe(200);
 const users = await response.json();
  expect(users).toHaveLength(10);
  expect(users[0].name).toBe('Leanne Graham');
});

test('GET /users/1 renvoiele 1er utilisateur', { tag: '@api' }, async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
  expect(response.status()).toBe(200);

  const users = await response.json();
  expect(users.id).toBe(1);
  expect(users.username).toBe('Bret');
});

test('POST /posts crée un post', { tag: '@api' }, async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts',{
  data:{title:'Bonjour', body:'Mon premier post', userId: 1},
});
  expect(response.status()).toBe(201);
  const post = await response.json();
  expect(post.title).toBe('Bonjour');
  expect(post.body).toBe('Mon premier post');
  expect(post.userId).toBe(1);
});

test('GET /album renvoie 100 albums', { tag: '@api' }, async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/albums');

  expect(response.status()).toBe(200);
  const album = await response.json();
  expect(album).toHaveLength(100);
  expect(album[0].userId).toBe(1);
});