// All data fetching lives here
const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function getUsers() {
  const response = await fetch(`${BASE_URL}/users`); // wait for the server
  // fetch doesn't fail on errors like 404, so check it ourselves
  if (!response.ok) throw new Error('Could not load users');
  return response.json(); // turn the reply into JavaScript data
}

// Fetch one user by their number
export async function getUser(id) {
  const response = await fetch(`${BASE_URL}/users/${id}`);
  if (!response.ok) throw new Error('Could not load this user');
  return response.json();
}