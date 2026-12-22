import nodemailer from "nodemailer";

export const runtime = "nodejs";

const PROJECT_NAME = "Nikoo Homes 10";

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

export async function POST(request) {
  console.log("[leads] POST started");
  try {
    console.log("[leads] Reading request JSON");
    const data = await request.json();
    console.log("[leads] Request JSON parsed", {
      isObject: data !== null && typeof data === "object",
      namePresent: Boolean(data?.name),
      emailPresent: Boolean(data?.email),
      numberPresent: Boolean(data?.number),
      countryCodePresent: Boolean(data?.countryCode),
    });
    const name = String(data.name ?? "");
    const email = String(data.email ?? "");
    const number = String(data.number ?? "");
    const countryCode = String(data.countryCode ?? "");
    const phone = [countryCode, number].filter(Boolean).join(" ");
    const submittedAt = new Date().toISOString();

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = process.env.SMTP_PORT || 587;
    const smtpUser = process.env.SMTP_USER || "ahaanwell@gmail.com";
    const smtpPassword = process.env.SMTP_PASS || "qwbnsavibnsvdwma";
    const recipient = process.env.SMTP_TO_EMAIL || "mndigitalleads@gmail.com";

    console.log("[leads] SMTP configuration", {
      host: smtpHost || null,
      port: smtpPort || null,
      secure: Number(smtpPort) === 465,
      userConfigured: Boolean(smtpUser),
      passwordConfigured: Boolean(smtpPassword),
      passwordLength: smtpPassword?.length ?? 0,
      recipientConfigured: Boolean(process.env.SMTP_TO_EMAIL),
      recipient,
    });

    console.log("[leads] Creating SMTP transporter");
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(smtpPort),
      secure: Number(smtpPort) === 465,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
      auth: { user: smtpUser, pass: smtpPassword },
    });

    console.log("[leads] Sending SMTP message");
    await transporter.sendMail({
      from: `"${PROJECT_NAME} Website" <${smtpUser}>`,
      to: recipient,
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
                <tr><td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-weight:bold;width:120px">Name</td><td style="padding:10px 0;border-bottom:1px solid #e5e7eb">${escapeHtml(name)}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-weight:bold">Phone</td><td style="padding:10px 0;border-bottom:1px solid #e5e7eb">${escapeHtml(phone)}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-weight:bold">Email</td><td style="padding:10px 0;border-bottom:1px solid #e5e7eb">${escapeHtml(email || "Not provided")}</td></tr>
              </table>
              <p style="margin:18px 0 0;color:#6b7280;font-size:12px">Received: ${escapeHtml(submittedAt)} (UTC)</p>
            </div>
          </div>
        </div>
      `,
    });

    console.log("[leads] SMTP message sent successfully");
    return Response.json({ message: "Enquiry submitted successfully." });
  } catch (error) {
    console.error("[leads] Request/SMTP failed", {
      name: error?.name,
      code: error?.code,
      command: error?.command,
      responseCode: error?.responseCode,
      response: error?.response,
      message: error?.message,
      stack: error?.stack,
    });
    return Response.json({
      error: error?.message || "Unknown error",
      code: error?.code || "SMTP_ERROR",
      command: error?.command || null,
      response: error?.response || null,
      responseCode: error?.responseCode || null,
      hostConfigured: Boolean(process.env.SMTP_HOST),
      portConfigured: Boolean(process.env.SMTP_PORT),
      userConfigured: Boolean(process.env.SMTP_USER),
      passwordConfigured: Boolean(process.env.SMTP_PASS),
    }, { status: 502 });
  }
}
