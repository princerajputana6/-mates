import nodemailer from 'nodemailer';

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.warn('⚠️  SMTP not configured — emails will be skipped.');
    return null;
  }
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 465,
    secure: String(SMTP_SECURE).toLowerCase() !== 'false',
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  transporter.verify().then(
    () => console.log('📧 SMTP ready'),
    (err) => console.warn('⚠️  SMTP verify failed:', err.message)
  );
  return transporter;
}

export async function sendBookingMail(booking) {
  const t = getTransporter();
  if (!t) return { skipped: true };

  const to = process.env.MAIL_TO || process.env.SMTP_USER;
  const from = process.env.MAIL_FROM || process.env.SMTP_USER;

  const dateStr = booking.date
    ? new Date(booking.date).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Not specified';

  const html = `
  <div style="font-family:Inter,Arial,sans-serif;background:#0b0f14;color:#f5efe6;padding:32px;border-radius:16px;max-width:600px;margin:auto;">
    <h1 style="margin:0 0 8px;font-size:22px;">
      <span style="background:linear-gradient(90deg,#ff7a18,#ffd28a,#7cc5ff);-webkit-background-clip:text;background-clip:text;color:transparent;">
        New सफ़रmates booking request
      </span>
    </h1>
    <p style="color:#bdb8ad;margin:0 0 24px;font-size:13px;">A traveler just submitted the booking form.</p>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <tr><td style="padding:8px 0;color:#928e85;width:140px;">Name</td><td><strong>${escape(booking.name)}</strong></td></tr>
      <tr><td style="padding:8px 0;color:#928e85;">Email</td><td><a style="color:#ff7a18;" href="mailto:${escape(booking.email)}">${escape(booking.email)}</a></td></tr>
      <tr><td style="padding:8px 0;color:#928e85;">Destination</td><td>${escape(booking.destination)}</td></tr>
      <tr><td style="padding:8px 0;color:#928e85;">Travelers</td><td>${booking.travelers || 1}</td></tr>
      <tr><td style="padding:8px 0;color:#928e85;">Preferred date</td><td>${escape(dateStr)}</td></tr>
      <tr><td style="padding:8px 0;color:#928e85;vertical-align:top;">Notes</td><td>${escape(booking.notes || '—').replace(/\n/g, '<br/>')}</td></tr>
    </table>
    <p style="color:#928e85;font-size:12px;margin-top:24px;">
      Booking ID: ${booking._id || ''}<br/>
      Received: ${new Date().toLocaleString()}
    </p>
  </div>`;

  const text = `New सफ़रmates booking request

Name:        ${booking.name}
Email:       ${booking.email}
Destination: ${booking.destination}
Travelers:   ${booking.travelers || 1}
Date:        ${dateStr}
Notes:       ${booking.notes || '—'}
Booking ID:  ${booking._id || ''}
Received:    ${new Date().toLocaleString()}`;

  return t.sendMail({
    from,
    to,
    replyTo: booking.email,
    subject: `🛵 New booking: ${booking.name} → ${booking.destination}`,
    text,
    html,
  });
}

function escape(s = '') {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
