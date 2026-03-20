/**
 * ────────────────────────────────────────────────────────────
 *  Alok Kumar — Portfolio Backend
 *  Stack : Node.js + Express + Nodemailer
 *  Route : POST /contact
 * ────────────────────────────────────────────────────────────
 */

const express    = require('express');
const nodemailer = require('nodemailer');
const cors       = require('cors');
require('dotenv').config();

const app  = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ────────────────────────────────────────────────
app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL || '*', // Replace '*' with your actual frontend URL in production
  methods: ['POST', 'GET'],
}));

// ── Nodemailer transporter (Gmail SMTP) ───────────────────────
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, // Your Gmail address (e.g. alokkumar68338@gmail.com)
    pass: process.env.EMAIL_PASS, // Gmail App Password (NOT your regular password)
  },
});

// Verify transporter config on startup
transporter.verify((err) => {
  if (err) {
    console.error('❌ Email transporter error:', err.message);
  } else {
    console.log('✅ Email transporter ready');
  }
});

// ── Utility: Simple email validator ───────────────────────────
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ── Health check route ────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Portfolio backend is running 🚀' });
});

// ── POST /contact ─────────────────────────────────────────────
app.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;

  // ── Input validation ─────────────────────────────────────
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'All fields (name, email, message) are required.' });
  }
  if (name.trim().length < 2) {
    return res.status(400).json({ success: false, error: 'Name must be at least 2 characters.' });
  }
  if (!isValidEmail(email.trim())) {
    return res.status(400).json({ success: false, error: 'Please provide a valid email address.' });
  }
  if (message.trim().length < 10) {
    return res.status(400).json({ success: false, error: 'Message must be at least 10 characters.' });
  }

  // ── Build email HTML ─────────────────────────────────────
  const htmlContent = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: auto; background: #0e1420; color: #e2e8f0; border-radius: 12px; overflow: hidden;">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #38bdf8, #818cf8); padding: 30px 36px;">
        <h1 style="margin: 0; font-size: 22px; font-weight: 800; color: #080c14;">📬 New Portfolio Message</h1>
        <p style="margin: 6px 0 0; color: rgba(8,12,20,0.7); font-size: 14px;">Someone reached out via your portfolio website</p>
      </div>

      <!-- Body -->
      <div style="padding: 36px;">
        
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 12px 16px; background: #131b2a; border-radius: 8px; margin-bottom: 10px;">
              <p style="margin: 0 0 4px; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #64748b;">From</p>
              <p style="margin: 0; font-size: 16px; font-weight: 600; color: #e2e8f0;">${name.trim()}</p>
            </td>
          </tr>
          <tr><td style="height: 10px;"></td></tr>
          <tr>
            <td style="padding: 12px 16px; background: #131b2a; border-radius: 8px;">
              <p style="margin: 0 0 4px; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #64748b;">Reply-to Email</p>
              <a href="mailto:${email.trim()}" style="margin: 0; font-size: 16px; font-weight: 600; color: #38bdf8;">${email.trim()}</a>
            </td>
          </tr>
          <tr><td style="height: 10px;"></td></tr>
          <tr>
            <td style="padding: 16px; background: #131b2a; border-radius: 8px;">
              <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #64748b;">Message</p>
              <p style="margin: 0; font-size: 15px; line-height: 1.7; color: #cbd5e1; white-space: pre-wrap;">${message.trim()}</p>
            </td>
          </tr>
        </table>

        <div style="margin-top: 28px; padding: 16px; border: 1px solid #1e2d45; border-radius: 8px; text-align: center;">
          <a href="mailto:${email.trim()}" style="display: inline-block; padding: 12px 28px; background: #38bdf8; color: #080c14; text-decoration: none; border-radius: 6px; font-weight: 700; font-size: 14px;">
            Reply to ${name.trim()}
          </a>
        </div>

      </div>

      <!-- Footer -->
      <div style="padding: 20px 36px; background: #131b2a; text-align: center;">
        <p style="margin: 0; font-size: 12px; color: #64748b;">Sent via your portfolio at alokkumar.dev · ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
      </div>

    </div>
  `;

  // ── Mail options ──────────────────────────────────────────
  const mailOptions = {
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to:   process.env.EMAIL_USER, // Send to your own inbox
    replyTo: email.trim(),
    subject: `📬 New message from ${name.trim()} via Portfolio`,
    html: htmlContent,
    // Plain text fallback
    text: `New message from your portfolio:\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nMessage:\n${message.trim()}`,
  };

  // ── Send email ────────────────────────────────────────────
  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent from: ${email.trim()} (${name.trim()})`);
    return res.status(200).json({ success: true, message: 'Message sent successfully!' });
  } catch (err) {
    console.error('❌ Failed to send email:', err.message);
    return res.status(500).json({ success: false, error: 'Failed to send email. Please try again later.' });
  }
});

// ── 404 handler ───────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found.' });
});

// ── Start server ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Portfolio backend running on http://localhost:${PORT}`);
  console.log(`📡 Accepting requests on POST /contact\n`);
});
