# Resend Email Setup Guide

## Backend API Setup

### 1. Environment Variables

Create a `.env` file in the root directory:

```
RESEND_API_KEY=re_your_resend_api_key_here
RESEND_TEMPLATE_ID=your_template_id_here
PORT=3001
```

### 2. Resend Email Template Setup

#### Option A: Using Resend Email Templates (Recommended)

1. Go to [Resend Dashboard](https://resend.com/templates)
2. Create a new email template
3. Use the following template variables in your template:
   - `{{from_name}}` - Contact's name
   - `{{from_email}}` - Contact's email
   - `{{phone}}` - Contact's phone number
   - `{{subject}}` - Email subject
   - `{{message}}` - Contact's message
   - `{{project_type}}` - Selected project type
   - `{{heard_from}}` - How they heard about you

4. Copy the template ID and add it to your `.env` file as `RESEND_TEMPLATE_ID`

#### Option B: Using HTML Template (Alternative)

If you prefer not to use Resend templates, you can modify `server.js` to use the HTML template directly:

```javascript
const { data, error } = await resend.emails.send({
  from: 'Sift Digital Contact Form <onboarding@resend.dev>',
  to: ['siftdigital@outlook.com'],
  replyTo: from_email,
  subject: subject || `New Contact Form Submission from ${from_name}`,
  html: htmlTemplate
    .replace(/{{from_name}}/g, from_name)
    .replace(/{{from_email}}/g, from_email)
    .replace(/{{phone}}/g, phone || 'Not provided')
    .replace(/{{subject}}/g, subject || 'Contact Form Submission')
    .replace(/{{message}}/g, message)
    .replace(/{{project_type}}/g, project_type || 'Not specified')
    .replace(/{{heard_from}}/g, heard_from || 'Not specified')
});
```

### 3. Frontend Environment Variable

Create a `.env` file in the root directory (or add to existing):

```
REACT_APP_API_URL=http://localhost:3001
```

For production, update this to your backend API URL.

### 4. Running the Application

#### Development (with backend):
```bash
npm run dev
```

This will start both the backend server (port 3001) and React app (port 3000).

#### Production:
1. Deploy the backend server (server.js) to a hosting service (Heroku, Railway, Vercel, etc.)
2. Update `REACT_APP_API_URL` in your React app's environment variables
3. Build and deploy your React app

## Email Template Variables

The following variables are available in your Resend email template:

- `{{from_name}}` - Contact's full name
- `{{from_email}}` - Contact's email address
- `{{phone}}` - Contact's phone number (or "Not provided")
- `{{subject}}` - Email subject line
- `{{message}}` - Contact's message/description
- `{{project_type}}` - Selected project type from dropdown
- `{{heard_from}}` - How they heard about you (referral source)

## Example Resend Template HTML

```html
<h2>New Contact Form Submission</h2>
<p><strong>Name:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Phone:</strong> {{phone}}</p>
<p><strong>Subject:</strong> {{subject}}</p>
<p><strong>Project Type:</strong> {{project_type}}</p>
<p><strong>How did you hear about us?</strong> {{heard_from}}</p>
<p><strong>Message:</strong></p>
<p>{{message}}</p>
```

