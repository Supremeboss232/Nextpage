import sgMail from '@sendgrid/mail';
import mailchimp from 'mailchimp-marketing';

sgMail.setApiKey(process.env.SENDGRID_API_KEY || '');
mailchimp.setConfig({
  apiKey: process.env.MAILCHIMP_API_KEY || '',
  server: process.env.MAILCHIMP_SERVER_PREFIX || 'us1'
});

export async function sendWelcomeEmail(to: string, data: { name?: string; token?: string }) {
  if (!process.env.SENDGRID_API_KEY) {
    // eslint-disable-next-line no-console
    console.warn('SendGrid not configured; skipping welcome email');
    return;
  }
  const msg = {
    to,
    from: process.env.SENDGRID_FROM || 'hello@example.com',
    subject: 'Welcome to Interest Yield Pro',
    text: `Hello ${data.name || ''}, welcome!`,
    html: `<p>Hello ${data.name || ''}, welcome!</p>`
  };
  await sgMail.send(msg);
}

export async function addToNewsletter(email: string, tags: string[] = []) {
  const listId = process.env.MAILCHIMP_LIST_ID;
  if (!process.env.MAILCHIMP_API_KEY || !listId) {
    // eslint-disable-next-line no-console
    console.warn('Mailchimp not configured; skipping addToNewsletter');
    return;
  }
  await mailchimp.lists.addListMember(listId, {
    email_address: email,
    status: 'subscribed',
    tags
  });
}
