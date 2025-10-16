# MFA Redirect Frontend

A Next.js demonstration showcasing a centralized Multi-Factor Authentication (MFA) flow. It features source tracking via URL parameters (`?source=...`), seamless redirects, and simulated authentication using localStorage. This implementation serves as a reference for implementing clean authentication UX patterns.

This project demonstrates how a unified MFA backend could handle authentication requests from multiple user interfaces, providing a consistent and secure authentication experience across different applications.

## Run

```bash
npm install
npm run dev
```

## Demo
Open: `http://localhost:3000/?source=partnerA` and follow the redirect.

OTP for demo: `123456`
