import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { formData } = req.body

  if (!formData || !formData.name || !formData.email || !formData.message) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  try {
    // Send notification email to Wild Bill Pickles
    const notificationEmail = await resend.emails.send({
      from: 'Wild Bill Pickles Contact Form <onboarding@resend.dev>',
      to: ['Katie@wildbillpickles.com'],
      replyTo: formData.email,
      subject: `🔥 New ${formData.subject || 'Contact'} from ${formData.name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #1A1A1A; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #1B4332; color: white; padding: 30px; text-align: center; border-radius: 12px 12px 0 0; }
            .header h1 { margin: 0; font-size: 24px; }
            .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
            .field { margin-bottom: 16px; }
            .field label { font-weight: bold; color: #1B4332; display: block; margin-bottom: 4px; }
            .field value { display: block; padding: 8px 12px; background: #f9f9f9; border-radius: 6px; }
            .footer { background: #f3f4f6; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-radius: 0 0 12px 12px; }
            .badge { display: inline-block; background: #E63946; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🌶️ New Contact Form Submission</h1>
              <p style="margin: 8px 0 0; opacity: 0.85;">Wild Bill Pickles Website</p>
            </div>
            <div class="content">
              <div class="field">
                <label>Name:</label>
                <div style="padding: 8px 12px; background: #f9f9f9; border-radius: 6px;">${formData.name}</div>
              </div>
              <div class="field">
                <label>Email:</label>
                <div style="padding: 8px 12px; background: #f9f9f9; border-radius: 6px;">
                  <a href="mailto:${formData.email}">${formData.email}</a>
                </div>
              </div>
              <div class="field">
                <label>Phone:</label>
                <div style="padding: 8px 12px; background: #f9f9f9; border-radius: 6px;">${formData.phone || 'Not provided'}</div>
              </div>
              <div class="field">
                <label>Subject:</label>
                <div style="padding: 8px 12px; background: #f9f9f9; border-radius: 6px;">
                  <span class="badge">${formData.subject || 'General Inquiry'}</span>
                </div>
              </div>
              <div class="field">
                <label>Order Type:</label>
                <div style="padding: 8px 12px; background: #f9f9f9; border-radius: 6px;">${formData.orderType || 'Not specified'}</div>
              </div>
              <div class="field">
                <label>Message:</label>
                <div style="padding: 12px; background: #f9f9f9; border-radius: 6px; white-space: pre-wrap;">${formData.message}</div>
              </div>
            </div>
            <div class="footer">
              <p>This message was sent from the Wild Bill Pickles website contact form.</p>
              <p>Reply directly to this email to respond to ${formData.name}.</p>
            </div>
          </div>
        </body>
        </html>
      `
    })

    // Send confirmation email to the customer
    try {
      await resend.emails.send({
        from: 'Wild Bill Pickles <onboarding@resend.dev>',
        to: [formData.email],
        subject: '🔥 Thanks for reaching out to Wild Bill Pickles!',
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #1A1A1A; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #1B4332; color: white; padding: 30px; text-align: center; border-radius: 12px 12px 0 0; }
              .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
              .footer { background: #f3f4f6; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-radius: 0 0 12px 12px; }
              .cta { display: inline-block; background: #E63946; color: white; padding: 12px 30px; border-radius: 25px; text-decoration: none; font-weight: bold; margin-top: 16px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🌶️ Wild Bill Pickles</h1>
                <p style="margin: 8px 0 0; opacity: 0.85;">Thanks for reaching out!</p>
              </div>
              <div class="content">
                <p>Hey ${formData.name}! 👋</p>
                <p>Thanks for getting in touch with Wild Bill Pickles! We got your message and we're on it faster than habanero heat kicks in.</p>
                <p>Katie will get back to you soon. In the meantime, here's a recap of what you sent us:</p>
                <div style="background: #FFF8F0; padding: 16px; border-radius: 8px; margin: 16px 0; border-left: 4px solid #E63946;">
                  <p style="margin: 0;"><strong>Subject:</strong> ${formData.subject || 'General Inquiry'}</p>
                  <p style="margin: 8px 0 0;"><strong>Message:</strong> ${formData.message.substring(0, 200)}${formData.message.length > 200 ? '...' : ''}</p>
                </div>
                <p>Can't wait? Give us a call:</p>
                <p style="font-size: 18px; font-weight: bold; color: #E63946;">📞 512-919-6803</p>
                <p>Stay spicy! 🌶️🔥</p>
                <p><strong>— The Wild Bill Pickles Crew</strong></p>
              </div>
              <div class="footer">
                <p>Wild Bill Pickles | Austin, TX</p>
                <p><a href="https://www.facebook.com/wildbillpickles/">Follow us on Facebook</a></p>
              </div>
            </div>
          </body>
          </html>
        `
      })
    } catch (followUpError) {
      console.warn('Follow-up email failed:', followUpError)
      // Don't fail the whole request if follow-up fails
    }

    return res.status(200).json({ success: true, data: notificationEmail })
  } catch (error) {
    console.error('Email send error:', error)
    return res.status(500).json({ error: 'Failed to send email' })
  }
}
