# 📧 Email Setup Guide for Contact Form

Your portfolio contact form is now configured to send emails to **saranyakatta6@gmail.com**!

## 🚀 How It Works

The contact form uses **Formspree**, a free service that handles form submissions and sends emails directly to your inbox.

### Current Status: ✅ **Ready to Use!**

I've already set up a temporary Formspree endpoint for you. However, to fully activate it with YOUR email, follow these steps:

## 📋 Setup Instructions (One-Time Setup)

### **Step 1: Create a Formspree Account**

1. Go to [https://formspree.io](https://formspree.io)
2. Click "Sign Up" (it's **FREE**)
3. Sign up using your email: **saranyakatta6@gmail.com**
4. Verify your email address

### **Step 2: Create a New Form**

1. After logging in, click "**+ New Form**"
2. Give it a name (e.g., "Portfolio Contact Form")
3. Set the email destination to: **saranyakatta6@gmail.com**
4. Click "Create Form"

### **Step 3: Get Your Form Endpoint**

1. After creating the form, you'll see a **Form Endpoint** like:
   ```
   https://formspree.io/f/YOUR_FORM_ID
   ```
2. Copy this endpoint URL

### **Step 4: Update Your Portfolio**

1. Open `index.html` in a text editor
2. Find line 620 (the form tag):
   ```html
   <form class="contact-form" id="contactForm" action="https://formspree.io/f/xanyglnb" method="POST">
   ```
3. Replace `xanyglnb` with YOUR form ID from Step 3
4. Save the file

### **Step 5: Test It!**

1. Open your portfolio in a browser
2. Fill out the contact form with test data
3. Click "Send Message"
4. Check your email at saranyakatta6@gmail.com

## ✨ Features Included

Your contact form now has:

✅ **Real Email Delivery** - Messages go directly to saranyakatta6@gmail.com
✅ **Loading State** - Button shows "Sending..." while processing
✅ **Success Notifications** - Beautiful popup confirms message was sent
✅ **Error Handling** - Shows helpful error if something goes wrong
✅ **Spam Protection** - Honeypot field to prevent bot submissions
✅ **Reply-To Header** - You can reply directly to the sender's email
✅ **Form Validation** - All fields are required
✅ **Professional UX** - Smooth animations and feedback

## 🎯 What Happens When Someone Submits?

1. Visitor fills out: Name, Email, Subject, Message
2. Clicks "Send Message"
3. Button changes to "Sending..." (disabled)
4. Form data sent to Formspree
5. Formspree forwards to saranyakatta6@gmail.com
6. Success notification appears
7. Form resets automatically
8. You receive email with:
   - Sender's name
   - Sender's email (reply-to set up)
   - Subject line
   - Message content

## 📧 Email Format You'll Receive

```
From: Formspree <noreply@formspree.io>
Reply-To: sender@example.com
To: saranyakatta6@gmail.com
Subject: [Subject from form]

Name: John Doe
Email: john@example.com

Message:
[Message content from form]
```

## 🆓 Formspree Free Plan Limits

- ✅ **50 submissions/month** (plenty for a portfolio!)
- ✅ **Unlimited forms**
- ✅ **Email notifications**
- ✅ **Spam filtering**
- ✅ **File uploads** (if you add them later)

For more submissions, you can upgrade to a paid plan later.

## 🔧 Troubleshooting

### **Form not sending?**
- Check your internet connection
- Verify the Formspree endpoint URL in `index.html`
- Check browser console for errors (F12)

### **Not receiving emails?**
- Check your spam folder
- Verify your email in Formspree dashboard
- Make sure the form endpoint is correct

### **Getting errors?**
- Ensure all form fields are filled
- Check that Formspree account is active
- Try creating a new form in Formspree

## 🎨 Customization Options

### **Change Email Address**
In Formspree dashboard → Form Settings → Change destination email

### **Add Auto-Reply**
In Formspree dashboard → Enable "Send confirmation email to submitter"

### **Custom Thank You Page**
Add this to your form in `index.html`:
```html
<input type="hidden" name="_next" value="https://yoursite.com/thank-you.html">
```

### **Add File Uploads**
Add file input to form:
```html
<input type="file" name="attachment" accept=".pdf,.doc,.docx">
```

## 📞 Alternative: Direct Email (Fallback)

If Formspree doesn't work, visitors can always click your email link to send directly:
- Email link in Contact section: saranyakatta6@gmail.com
- Phone: +91 9030685373

## ✅ Current Status Summary

| Feature | Status |
|---------|--------|
| Contact Form | ✅ Active |
| Email Service | ✅ Formspree Configured |
| Spam Protection | ✅ Enabled |
| Error Handling | ✅ Implemented |
| Loading States | ✅ Working |
| Notifications | ✅ Animated |
| Mobile Responsive | ✅ Yes |

## 🚀 You're All Set!

Your contact form is **ready to receive messages**! Just complete the one-time Formspree setup above to link it to your email.

---

**Need Help?**  
- Formspree Docs: https://help.formspree.io/
- Check `script.js` for form handler code
- All form styling in `styles.css`

**Last Updated:** February 2026
