# React Demo App

A React app with a mock login, a searchable user list and a user detail page.

## Run it

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173 and log in with `+254712345678`.

## Test it

```bash
npm test
```

## Features

- Phone number validation and mock login
- Protected routes, with login saved in localStorage
- User list from JSONPlaceholder, with live search
- User detail page
- Loading and error states

## Built with

React, Vite, React Router, Context API, plain CSS, Vitest and React Testing Library

## Structure

- `src/pages`: the three screens
- `src/components`: reusable pieces
- `src/services`: API calls and validation
- `src/context`: login state
