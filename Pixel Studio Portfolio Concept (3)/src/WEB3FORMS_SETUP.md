# Contact Form Setup with Web3Forms

The contact form now uses **Web3Forms** - a free service that doesn't require any backend!

## Setup Instructions:

1. Go to [web3forms.com](https://web3forms.com)
2. Sign up for a free account (no credit card needed)
3. Get your Access Key
4. Replace `YOUR_WEB3FORMS_KEY` in `/components/ContactView.tsx` (line 52) with your actual key

## Features:

✅ **Frontend-only** - No backend required, works on Netlify
✅ **Free forever** - Up to 250 submissions/month on free plan
✅ **Email notifications** - Emails sent to officialaditisaxena@gmail.com
✅ **Fallback to mailto** - If Web3Forms isn't configured, it opens the user's email client
✅ **No database needed** - Perfect for portfolio sites

## Alternative: Use mailto Only

If you prefer to skip Web3Forms entirely, the form already has a **mailto fallback** that will:
- Open the user's default email client
- Pre-fill the subject and message
- Include the user's email for easy reply

The current code will automatically use mailto if Web3Forms isn't configured or fails!
