# SAFER Cybersecurity — Official Static Website

**Securing Assets From Emerging Risks.**

A hardened, responsive, frontend-only static website for **SAFER Cybersecurity**, ready to deploy directly to **GitHub Pages**.

## Features

- **Multi-View Hash Navigation (`#/home`, `#/about`, `#/services`, `#/contact`)**: Works cleanly on GitHub Pages root or project subpaths (`https://<username>.github.io/<repo>/`) with zero server configuration.
- **Core Services Showcase**: Clear overview and structured breakdown of Cybersecurity Assessment, Vulnerability Assessment & Penetration Testing (VAPT), Network Security, and Information Security Advisory & Training, with category filters and FAQ accordion.
- **Meet Our Leadership**: Dedicated executive leadership cards for Co-Founders **Shuaib Jama** and **Ifrah Mohammed** with biographies, expertise areas, and portrait frames.
- **Top Header Help Button (WhatsApp)**: Direct `? Help` button in the header linking straight to WhatsApp (`+252 63 4627801`).
- **Working Contact & Inquiry Tools**: Validated inquiry form supporting **Open in Email App (`mailto:`)**, **Send via WhatsApp**, and **Copy Message**, alongside direct contact details (`SaferCS@outlook.com`).
- **Security-Hardened Frontend**: Strict Content Security Policy (`connect-src 'none'`, zero inline scripts/styles), DOM construction without `innerHTML`, strict route allowlisting, CRLF-safe `mailto:` encoding, and `/.well-known/security.txt`.

## Company Profile PDF

The official SAFER Cybersecurity Company Profile is stored at `assets/SAFER-Cybersecurity-Company-Profile.pdf` and linked from the website for visitor download.

## Optional Direct Email Form (Formspree / Web3Forms)

By default, the inquiry form opens the visitor's email client (`mailto:`) or WhatsApp (`+252 63 4627801`) with `connect-src 'none'` enforced.
To enable direct in-page form submission:
1. Create a free form endpoint (for example on Formspree linked to `SaferCS@outlook.com`).
2. Paste the `https://...` endpoint URL into `DIRECT_FORM_ENDPOINT` inside `js/app.js`.
3. Update `connect-src` in `index.html` from `connect-src 'none'` to `connect-src https://formspree.io;`.

## Leadership Portrait Photographs

- `assets/shuaib-jama.jpg` — Shuaib Jama (Co-Founder & Technical Director)
- `assets/ifrah-mohammed.jpg` — Ifrah Mohammed (Co-Founder & Director of Cybersecurity Services)

## Project Structure

```text
.
├── index.html                  # Main entry point (hardened CSP & metadata)
├── 404.html                    # Branded GitHub Pages fallback page
├── .nojekyll                   # Ensures .well-known/ is served by GitHub Pages
├── robots.txt                  # Search engine crawling policy
├── SECURITY.md                 # Security architecture & reporting policy
├── .well-known/
│   └── security.txt            # RFC 9116 security contact metadata
├── assets/
│   ├── favicon.png                             # Circular SAFER S-shield favicon
│   ├── og-banner.png                           # 1200x630 social share preview banner
│   ├── logo.webp                               # SAFER Cybersecurity logo
│   ├── SAFER-Cybersecurity-Company-Profile.pdf # Company profile PDF
│   ├── shuaib-jama.jpg                         # Portrait photograph (Shuaib Jama)
│   └── ifrah-mohammed.jpg                      # Portrait photograph (Ifrah Mohammed)
├── css/
│   └── styles.css              # Responsive, accessible stylesheet
└── js/
    └── app.js                  # Hardened vanilla JS application
```

## Publish to GitHub Pages

1. Create a new repository on GitHub (for example, `safer-cybersecurity`).
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Deploy SAFER Cybersecurity static website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, then click **Save**.
5. After 1–2 minutes, your live link (`https://<your-username>.github.io/<your-repo>/`) will be active and ready to share.
