# Contact Form Setup Instructions

Your contact form is now fully configured! Here's what's been set up:

## ✨ What's Working

1. **Database Storage**: All contact form submissions are stored in Supabase's key-value database
2. **Form Validation**: The form validates all fields before submission
3. **Real-time Feedback**: Terminal-style feedback messages show submission status
4. **Toast Notifications**: Modern toast notifications for success/error states

## 📧 Email Notifications Setup

To receive email notifications when someone submits the contact form, you need to set up Resend:

### Step 1: Get Your Resend API Key

1. Go to [resend.com](https://resend.com) and sign up for a free account
2. Navigate to **API Keys** in your dashboard
3. Click **Create API Key**
4. Copy the API key (it starts with `re_`)

### Step 2: Add API Key to Your Project

A modal should have appeared asking for your `RESEND_API_KEY`. Paste your API key there.

If the modal didn't appear, you can add it manually in your Supabase dashboard:
1. Go to your Supabase project settings
2. Navigate to **Edge Functions** → **Secrets**
3. Add a new secret:
   - Name: `RESEND_API_KEY`
   - Value: Your Resend API key

### Step 3: Verify Your Domain (Optional but Recommended)

For production use, you should verify your domain with Resend:
1. In Resend dashboard, go to **Domains**
2. Add your domain
3. Add the provided DNS records to your domain registrar
4. Once verified, update line 61 in `/supabase/functions/server/index.tsx`:
   - Change: `from: "Aditi's Protocol <onboarding@resend.dev>"`
   - To: `from: "Aditi's Protocol <noreply@yourdomain.com>"`

## 🎯 How It Works

When someone fills out your contact form:

1. **Form Submission** → Data is validated on the frontend
2. **Database Storage** → Submission is saved to Supabase with a unique ID
3. **Email Notification** → You receive an email at `officialaditisaxena@gmail.com`
4. **User Feedback** → They see a success message with your 24-hour response time

## 🔍 View Submissions

All submissions are stored in the database. You can access them at:
```
https://rpdztldfhtydiuxlnzgc.supabase.co/functions/v1/make-server-96a147f5/contact/all
```

## 🎨 Email Template

Emails will arrive in your retro-futuristic protocol style:
- **Subject**: "New Contact Form Submission from [Name]"
- **Design**: Dark theme with neon purple/aqua accents
- **Content**: Name, email, message, and timestamp

## 🚀 Testing

1. Go to your contact section (click the window in the studio)
2. Fill out the form with test data
3. Click "TRANSMIT"
4. You should see:
   - Terminal message: "SUCCESS: Message transmitted!"
   - Toast notification appears
   - Form clears
   - Email arrives at your inbox (if RESEND_API_KEY is configured)

## 📊 Rate Limits

Resend free tier includes:
- 100 emails/day
- 3,000 emails/month

Perfect for a portfolio contact form!

## 🔒 Security Notes

- All submissions require CORS validation
- The RESEND_API_KEY is only accessible server-side
- Form data is validated before processing
- Email failures don't break the form submission

## 🎮 Retro Features

- **Terminal Feedback**: Messages typed out character-by-character
- **CRT Aesthetics**: Neon glows and pixel-perfect styling
- **Status Indicators**: Animated dots showing "ENCRYPTED CONNECTION"
- **Loading States**: Submit button disables during transmission

---

**Need Help?** Check the console logs if submissions aren't working. The backend logs detailed error messages for debugging.
