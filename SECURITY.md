# ESTILO Security Architecture

This storefront ships with baseline security headers in `next.config.mjs`: CSP, frame blocking, content-type protection, referrer policy, permissions policy, and cross-origin opener isolation.

Production integrations should add:

- Supabase or equivalent auth with encrypted, httpOnly, secure sessions.
- Server-side validation for all checkout, account, image upload, and admin mutations.
- CSRF protection on state-changing routes.
- Payment processing through a PCI-compliant provider such as Razorpay or Stripe.
- API rate limiting at the edge and origin.
- Fraud signals for velocity, address mismatch, chargeback history, and bot-like checkout behavior.
- Cloudflare WAF, bot fight mode, DDoS protection, image resizing, and cache rules.
- Role-based admin access for catalog, inventory, content, and order operations.
- Dependency auditing in CI with locked production installs.
