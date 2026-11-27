import nodemailer from 'nodemailer';

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload' });
    }
  }
  body = body || {};

  // Spam honeypot: silently succeed without sending email
  if (body._gotcha && String(body._gotcha).trim() !== '') {
    return res.status(200).json({ ok: true });
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const company = String(body.company || '').trim();
  const website = String(body.website || '').trim();
  const projectType = String(body.projectType || 'New 3D Website').trim();
  const budget = String(body.budget || 'Need Advice').trim();
  const notes = String(body.notes || '').trim();

  if (!name || !isValidEmail(email) || !company || !notes) {
    return res.status(400).json({
      ok: false,
      error: 'Please complete all required fields with a valid work email.'
    });
  }

  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER || 'arindamonclickinnovation@gmail.com';
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO_EMAIL || 'arindamonclickinnovation@gmail.com';

  if (!host || !user || !pass || !to) {
    console.error('[api/contact] Missing SMTP environment variables');
    return res.status(500).json({
      ok: false,
      error: 'Email service is not configured yet.'
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass }
    });

    const subject = `Showcase3D Brief: ${company} (${projectType} · ${budget})`;
    const text = [
      `New Project Brief — Showcase3D.cloud`,
      ``,
      `Full Name: ${name}`,
      `Work Email: ${email}`,
      `Company / Brand: ${company}`,
      `Current Website: ${website || 'Not provided'}`,
      `Project Type: ${projectType}`,
      `Budget Range: ${budget}`,
      ``,
      `Project Notes:`,
      notes
    ].join('\n');

    const html = `
      <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:600px;margin:0 auto;color:#111;">
        <h2 style="margin:0 0 16px;font-size:20px;">New Project Brief — Showcase3D.cloud</h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
          <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#666;width:150px;">Full Name</td><td style="padding:8px 0;border-bottom:1px solid #eee;"><strong>${escapeHtml(name)}</strong></td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#666;">Work Email</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#666;">Company / Brand</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${escapeHtml(company)}</td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#666;">Website</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${escapeHtml(website || 'Not provided')}</td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#666;">Project Type</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${escapeHtml(projectType)}</td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#666;">Budget Range</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${escapeHtml(budget)}</td></tr>
        </table>
        <div style="background:#f7f7f8;padding:16px;border-radius:8px;white-space:pre-wrap;line-height:1.5;">${escapeHtml(notes)}</div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Showcase3D Briefs" <${user}>`,
      to,
      replyTo: email,
      subject,
      text,
      html
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[api/contact] Failed to send email:', err);
    return res.status(500).json({
      ok: false,
      error: 'Unable to send brief right now. Please try again shortly.'
    });
  }
}
