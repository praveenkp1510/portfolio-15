import emailjs from '@emailjs/browser';
import { personalInfo } from '../data/personalInfo';

/**
 * Read EmailJS configuration from Vite environment variables.
 */
export function getEmailConfig() {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_rnu3n0g';
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  return { serviceId, templateId, publicKey };
}

/**
 * Send a contact form message via EmailJS with both sender and recipient params.
 */
export async function sendContactEmail({ name, email, message }) {
  const { serviceId, templateId, publicKey } = getEmailConfig();

  if (!serviceId || !templateId || !publicKey) {
    throw new Error('Email service is not configured.');
  }

  const trimmedEmail = email.trim();

  return await emailjs.send(
    serviceId,
    templateId,
    {
      from_name: name.trim(),
      from_email: trimmedEmail,
      reply_to: trimmedEmail,
      message: message.trim(),
      to_name: personalInfo.name,
      to_email: personalInfo.contact.email,
    },
    { publicKey }
  );
}

