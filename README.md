# JOKER SECURITY

Created by Yousef Elgorf.

A public Arabic-first digital-safety education and first-checkup PWA.

## Current features
- Arabic RTL responsive interface and dark Joker-inspired original identity.
- Installable PWA shell and basic offline caching.
- Local URL structure heuristics (not a malware verdict or reputation scan).
- Browser-exposed device information and user-guided security checklist.
- Official account security/session-management links for Google, Facebook, Instagram, Telegram and WhatsApp.
- Incident-response guidance.

## Important limitations
A normal website cannot silently inspect the phone's installed apps, files, malware state, or private account sessions. Account session details are shown by the relevant provider after the user signs in directly. Never ask users for provider passwords, OTPs, recovery codes, or session cookies. Do not claim a device is compromised based only on browser data.

## Deployment
The repository is connected to Vercel. Every push to `main` triggers a deployment. The app is static and requires no secrets for the currently implemented features.

## Next production phase
To enable real user accounts and private scan history, provision a dedicated Supabase project, configure publishable client credentials as Vercel environment variables, and apply a reviewed RLS schema. Do not reuse service-role keys in browser code.