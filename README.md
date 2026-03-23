# Relay

Relay is a metadata-based CDN router for JavaScript files. It redirects clean CDN-style URLs to hosting providers like jsDelivr or GitHub.

## Features

- Package registration
- Redirection to jsDelivr for GitHub-hosted files
- Support for specific versions and `latest` resolution
- Postgres metadata storage via Neon and Drizzle ORM
- Rate limiting and security headers

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="your_neon_postgresql_connection_string"
   PORT=3000
   ```

3. **Run Migrations:**
   ```bash
   npx drizzle-kit generate
   npx drizzle-kit migrate --config=drizzle.config.ts
   ```

4. **Start the Server:**
   ```bash
   npm start
   ```

## API usage

### Register a Package
`POST /register`
```json
{
  "name": "tautology",
  "version": "1.0.0",
  "source": "github",
  "repo": "user/repo",
  "file": "dist/index.js"
}
```

### Resolve a CDN URL
`GET /:name@:version`

Example: `GET /tautology@1.0.0` or `GET /tautology@latest`

Redirects functionality to:
`https://cdn.jsdelivr.net/gh/user/repo@version/dist/index.js`

## Development

To run with auto-reload:
```bash
npx tsx watch src/index.ts
```
