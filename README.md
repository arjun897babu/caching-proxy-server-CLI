# Caching Proxy Server

A small CLI caching reverse-proxy built in TypeScript / Node.js.

This project provides a simple proxy that forwards GET requests to an origin server, caches the origin responses in memory, and serves cached responses for subsequent requests.

**Key features**

- Accepts `--port` and `--origin` CLI options to configure runtime behavior.
- `--clear-cache` option to clear in-memory cache before starting.


**Install**

Install dependencies:

```powershell
npm install
```

Run in development mode (uses `ts-node`):

```powershell
npm run dev
```

Build and run the compiled output:

```powershell
npm run build
node dist/main.js -- --port=8080 --origin=http://example.com
```

**Usage / CLI options**

- `--port` (number) — Port for the proxy server (overrides `PORT` env var).
- `--origin` (string) — Origin base URL to forward requests to (overrides `ORIGIN_URL` env var).
- `--clear` (boolean) — Clear in-memory cache before starting.

Clear cache:

```powershell
npm run dev -- --clear
```

Notes and assumptions

- The current implementation proxies only HTTP GET requests.
- Cache is in-memory (process-lifetime).
- The cache key is the request path + query string (express `req.originalUrl`).
- Response bodies are stored as base64 in memory.
 
**License & author**

Author: Arjun babu

Project link:

https://roadmap.sh/projects/caching-server

---

**Global install / `npm link`**

You can link this project locally to create a global `caching-proxy-server` command. This is useful for testing the CLI as if it were an installed package.

1. Build the project (so the `dist` output exists):

```powershell
npm run build
```

2. Link the package globally from the project root:

```powershell
npm link
```

3. Now you can run the CLI globally as `caching-proxy-server`:

```powershell
caching-proxy-server --port 8080 --origin https://example.com
```

4. To remove the global link later:

```powershell
npm unlink -g caching-proxy-server
cd <project-root>
npm unlink
``` 