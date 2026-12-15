import { siteConfig } from "@/data";

const EMAIL = siteConfig.email;

const subject = "Internship Opportunity";

export function buildEmailLinks(body = "") {
  // Default email app
  const mailtoParams = new URLSearchParams({ subject });

  if (body) {
    mailtoParams.set("body", body);
  }

  const mailtoQuery = mailtoParams.toString().replaceAll("+", "%20");

  const mailtoUrl = `mailto:${EMAIL}?${mailtoQuery}`;

  // Gmail Web compose
  const gmailParams = new URLSearchParams({
    to: EMAIL,
    su: subject,
    body,
    tf: "cm",
  });

  const gmailUrl =
    "https://mail.google.com/mail/u/0/?" +
    gmailParams.toString();

  // Outlook Web compose
  const outlookParams = new URLSearchParams({
    to: EMAIL,
    subject,
    body,
  });

  const outlookUrl =
    "https://outlook.live.com/mail/0/deeplink/compose?" +
    outlookParams.toString();

  return {
    mailtoUrl,
    gmailUrl,
    outlookUrl,
  };
}
