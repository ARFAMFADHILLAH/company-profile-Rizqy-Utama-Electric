# Security Audit Report: Rizqy Utama Electric Company Profile

**Date:** December 3, 2026  
**Target:** Rizqy Utama Electric Company Profile (Next.js 16 Static Export)  
**Scope:** `app/`, `public/`, `next.config.mjs`, `package.json`  
**Execution Policy:** Sandboxed source and local-only analysis  
**Status:** Complete

---

## Executive Summary

A comprehensive security audit was performed on the Rizqy Utama Electric company profile repository. The application is a static Next.js 16 website configured for static export (`output: 'export'`), rendering entirely on the client side with no backend API routes, database connections, authentication system, or server-side data mutation handlers.

**Key Findings:**
- **Confirmed Vulnerabilities:** 0
- **High / Critical Findings:** 0
- **Needs Validation (Low/Info):** 1 (Google Maps iframe missing `sandbox` attribute for defense-in-depth, though Google Maps requires standard permissions that sandbox would restrict).

Overall, the codebase demonstrates strong secure coding practices: React's built-in XSS protection, safe external links (`rel="noopener noreferrer"`), no dangerous sinks (`dangerouslySetInnerHTML`, `eval`), and hardcoded business information without hardcoded secrets.

---

## Trust Boundaries & Architecture

1. **Internet → Browser (Primary)**
   - Unauthenticated visitors access static HTML/CSS/JS via static hosting.
   - React 19 hydration on client side.

2. **Browser → External Services**
   - **WhatsApp (`wa.me`)**: Contact CTA with pre-filled message. Protected with `rel="noopener noreferrer"`.
   - **Email (`mailto:`)**: Direct email contact (`rizqyutamashop@gmail.com`).
   - **Google Maps (`maps.google.com`)**: Location embed with `referrerPolicy="no-referrer-when-downgrade"`.
   - **Marketplaces (Tokopedia, Shopee, TikTok Shop, Blibli)**: Official store links with `rel="noopener noreferrer"`.

3. **Data Storage & State**
   - No database, no cookies, no `localStorage`/`sessionStorage` usage.
   - Contact forms are purely client-side simulations (`setTimeout` + local React state) that do not exfiltrate or store data.

---

## Detailed Findings

### FINDING-01: Google Maps Iframe Lacks `sandbox` Attribute (Needs Validation / Low)
- **Component:** `app/kontak/page.tsx` (Line 181-190)
- **Attack Class:** Iframe Injection / Defense-in-Depth
- **Description:** The Google Maps embed iframe does not specify a `sandbox` attribute. While Google Maps is a trusted first-party embed, adding `sandbox="allow-scripts allow-same-origin allow-popups"` provides defense-in-depth against potential compromise of the embed source.
- **Impact:** Low. Google Maps is a trusted provider, and the embed URL is a hardcoded constant (`companyInfo.workshops[0].mapUrl + '&output=embed'`). There is no user-controlled input in the iframe `src`.
- **Recommendation:** Evaluate adding a restrictive `sandbox` attribute if it does not break map functionality (note: Google Maps typically requires `allow-scripts`, `allow-same-origin`, `allow-popups`, and `allow-forms`).

---

## Verified Safe Areas (Negative Findings)

1. **Cross-Site Scripting (XSS)**
   - All contact forms and user inputs are handled via React controlled components with default escaping.
   - No usage of `dangerouslySetInnerHTML`, `eval()`, or `Function()`.
   - Form status messages and error states are rendered as React text nodes.

2. **Open Redirect & Link Injection**
   - All external links (WhatsApp, marketplaces, Google Maps) are constructed from constants at build time (`companyInfo`, `contact.ts`).
   - No user-controlled query parameters or inputs are passed into URLs.
   - All `target="_blank"` links correctly use `rel="noopener noreferrer"` to prevent reverse tabnabbing.

3. **Secret Exposure**
   - No API keys, database credentials, or private keys found in source code.
   - Contact details (`rizqyutamashop@gmail.com`, phone numbers, workshop addresses) are public business information.

---

## Recommendations & Best Practices

1. **Content Security Policy (CSP):** When deploying to a static host (Vercel, Netlify, GitHub Pages, etc.), configure HTTP response headers or meta tags for CSP (`frame-ancestors 'self'`, `default-src 'self'`, `img-src 'self' data: https:`, etc.).
2. **Directory Naming:** Public directories contain spaces in names (e.g., `public/Alat Survei, Pemetaan & Konstruksi/`). While static export handles this, standardizing directory names to kebab-case prevents URL encoding issues on case-sensitive or strict Linux web servers.
3. **Form Production Readiness:** The contact form currently simulates submission. When integrating a backend service (e.g., EmailJS, Formspree, or a custom API route/serverless function), ensure proper server-side input validation and rate limiting.

---
*Report generated as part of the security audit workflow.*
