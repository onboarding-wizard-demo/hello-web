# hello-web

Web frontend. Renders a greeting page that fetches data from the **`hello-api`** service.

## Stack

- Node.js 20
- Express
- axios (HTTP client)

## Service dependencies

- `hello-api` — upstream user accounts API. Called over HTTP at `${HELLO_API_URL}` (default `http://hello-api:8000`).

## Run locally

```bash
npm install
HELLO_API_URL=http://localhost:8000 npm start
curl http://localhost:3000/
```

## Ownership

See `.github/CODEOWNERS`.
