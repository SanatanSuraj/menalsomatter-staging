# MenAlsoMatter Staging

A wellness and support platform dedicated to men's mental health, built with Next.js and Stripe.

---

## Project Overview

This is a Next.js web app for MenAlsoMatter.com, a platform supporting men's mental health.  
It allows users to donate, join raffles, and learn more about the mission.

---

## Key Features & Flow

1. **Home Page (`pages/index.js`):**
   - Shows the platform intro, a Join / Support CTA button, a Learn More button, and a progress bar.
   - Clicking Join / Support triggers a Stripe Checkout session for secure payment.

2. **Donate Page (`pages/donate.js`):**
   - Provides donation details and another Join / Support button.
   - Button POSTs to `/api/create-subscription-session` and redirects to Stripe Checkout.

3. **Learn More Page (`pages/about.js`):**
   - Explains the mission, how the platform works, contributor earnings, and ways to get involved.

4. **Thank You Page (`pages/thankyou.js`):**
   - After successful payment, Stripe redirects users here.
   - Displays confirmation and next steps.

5. **API Routes:**
   - `/api/create-subscription-session`: Creates a Stripe Checkout session for one-time payments.
   - `/api/webhook-stripe`: Handles Stripe webhook events to record payments and add credits to user accounts.

---

## Completed Assessment Modules

### Module 11 — Payment Integration ✅
- Stripe Checkout for one-time payments implemented
- Triggered from "Join / Support" CTA button
- Uses test mode keys (configurable via environment variables)
- Redirects to post-payment "Thank You" page
- Includes metadata for transaction tracking

### Module 12 — Webhook Handling ✅
- `/api/webhook-stripe` endpoint created to receive Stripe events
- Handles `payment_intent.succeeded` events
- Adds credits to user accounts (1 credit per $10 donated)
- Stores transactions in database (in-memory for demo)
- Logs Stripe event ID for audit purposes
- Includes error handling and logging

---

## Brand & UI

- Uses navy (#1E3A8A) and teal (#14B8A6) as primary/accent colors.
- Typography: Lato Bold for headlines, Open Sans Regular for body.
- UI: Rounded cards, gentle shadows, solid and ghost buttons, subtle progress indicators.

---

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Pradnyasharmaa/menalsomatter-staging.git
   cd menalsomatter-staging
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory with:
   ```env
   STRIPE_SECRET_KEY=sk_test_your_test_secret_key_here
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Test the payment flow:**
   - Use Stripe test card: 4242 4242 4242 4242
   - Any future expiry date
   - Any 3-digit CVC

---

## Deployment

- Code is pushed to GitHub.
- Deployed on Vercel with environment variables for Stripe keys and base URL.
- Webhook endpoint configured to receive Stripe events.

---

## Summary

The code provides a secure, branded donation and raffle flow, with clear navigation and confirmation, following MenAlsoMatter's mission and design guidelines. Both assigned modules (Payment Integration and Webhook Handling) have been completed and are ready for assessment.

---

## Author

Pradnyasharmaa# menalsomatter-staging
# menalsomatter-staging
