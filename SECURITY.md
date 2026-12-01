# Security Policy — SAFER Cybersecurity Website

## Security Architecture & Hardening

This is a static, frontend-only showcase website engineered for GitHub Pages with defense-in-depth controls:

1. **Strict Content Security Policy (CSP)**:
   - `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none';`
   - Zero inline `<script>` or `<style>` tags, zero inline `on*` event handlers, and zero external CDNs or third-party tracking scripts.
2. **DOM XSS Prevention by Construction**:
   - Application views are built exclusively with `document.createElement`, `document.createElementNS`, and `textContent` — never `innerHTML`, `outerHTML`, `document.write`, or `eval`.
   - URL hashes (`location.hash`) are strictly validated against frozen allowlists (`ROUTES` and `SERVICE_MAP`) before rendering or scrolling.
3. **Safe Contact & Inquiry Handling**:
   - All consultation form inputs are validated, length-capped, and stripped of control characters / CRLF before composing a `mailto:` URI or clipboard snippet.
   - `connect-src 'none'` enforces that no user input or telemetry is ever sent over the network by client scripts.
4. **Clickjacking & Privacy Controls**:
   - Frame-busting safeguard in `js/app.js` plus `Referrer-Policy: strict-origin-when-cross-origin` and `Permissions-Policy`.

## Recommended Edge / Proxy HTTP Headers (Optional Custom Domain)

GitHub Pages serves static files without custom response headers. If you front your custom domain with Cloudflare or a reverse proxy, add these HTTP response headers:

- `X-Frame-Options: DENY`
- `Content-Security-Policy: frame-ancestors 'none'`
- `X-Content-Type-Options: nosniff`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`

## Reporting a Vulnerability

If you discover a security issue in this website, please report it responsibly via email to **SaferCS@outlook.com** or see `/.well-known/security.txt`.
