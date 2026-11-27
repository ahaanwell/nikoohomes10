import nodemailer from "nodemailer";

export const runtime = "nodejs";

const LEAD_RECIPIENT = process.env.SMTP_TO_EMAIL || "info@searchmyspace.in";
const PROJECT_NAME = "Nikoo Homes 10";
let transporter;

function isNonEmptyString(value, maxLength) {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}

function isValidEmail(value) {
  return typeof value === "string" &&
    value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function getTransporter({ host, port, user, password }) {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      pool: true,
      maxConnections: 5,
      maxMessages: 100,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
      auth: { user, pass: password },
    });
  }

  return transporter;
}

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (
    !data ||
    !isNonEmptyString(data.name, 120) ||
    !isNonEmptyString(data.number, 40) ||
    (data.email && !isValidEmail(data.email)) ||
    (data.countryCode && !isNonEmptyString(data.countryCode, 20))
  ) {
    return Response.json({ error: "Please provide valid contact details." }, { status: 400 });
  }

  const port = Number(process.env.SMTP_PORT);
  const smtpUser = process.env.SMTP_USER || process.env.smtp_user;
  const smtpPassword = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST;

  if (!smtpHost || !Number.isInteger(port) || port < 1 || port > 65535 || !smtpUser || !smtpPassword) {
    console.error("Lead email configuration is incomplete. Set SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASS.");
    return Response.json({ error: "Enquiries are temporarily unavailable. Please try again later." }, { status: 503 });
  }

  const name = data.name.trim();
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const number = data.number.trim();
  const countryCode = typeof data.countryCode === "string" ? data.countryCode.trim() : "";
  const phone = [countryCode, number].filter(Boolean).join(" ");
  const submittedAt = new Date().toISOString();
  const safeName = escapeHtml(name);
  const safePhone = escapeHtml(phone);
  const safeEmail = escapeHtml(email || "Not provided");
  const safeSubmittedAt = escapeHtml(submittedAt);

  const mailTransporter = getTransporter({
    host: smtpHost,
    port,
    user: smtpUser,
    password: smtpPassword,
  });

  try {
    await mailTransporter.sendMail({
      from: `"${PROJECT_NAME} Website" <${smtpUser}>`,
      to: LEAD_RECIPIENT,
      replyTo: email || undefined,
      subject: `New Website Lead | ${PROJECT_NAME}`,
      text: [
        "NEW WEBSITE LEAD",
        PROJECT_NAME,
        "----------------------------------------",
        "CONTACT DETAILS",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || "Not provided"}`,
        "",
        `Submitted (UTC): ${submittedAt}`,
      ].join("\n"),
      html: `
        <div style="background:#f4f6f8;padding:24px;font-family:Arial,sans-serif;color:#1f2937">
          <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden">
            <div style="background:#1f2937;padding:20px 24px;color:#ffffff">
              <h1 style="margin:0;font-size:20px">New Website Lead</h1>
              <p style="margin:6px 0 0;font-size:14px">${PROJECT_NAME}</p>
            </div>
            <div style="padding:24px">
              <h2 style="margin:0 0 16px;font-size:16px">Contact details</h2>
              <table style="width:100%;border-collapse:collapse;font-size:14px">
                <tr><td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-weight:bold;width:120px">Name</td><td style="padding:10px 0;border-bottom:1px solid #e5e7eb">${safeName}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-weight:bold">Phone</td><td style="padding:10px 0;border-bottom:1px solid #e5e7eb">${safePhone}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-weight:bold">Email</td><td style="padding:10px 0;border-bottom:1px solid #e5e7eb">${safeEmail}</td></tr>
              </table>
              <p style="margin:18px 0 0;color:#6b7280;font-size:12px">Received: ${safeSubmittedAt} (UTC)</p>
            </div>
          </div>
        </div>
      `,
    });
  } catch (error) {
    console.error("Failed to deliver website lead by SMTP:", error);
    return Response.json({ error: "We could not submit your enquiry. Please try again later." }, { status: 502 });
  }

  return Response.json({ message: "Enquiry submitted successfully." }, { status: 200 });
}
