export const WHATSAPP = '+91 8851678180';
export const WA_URL = `https://wa.me/${WHATSAPP.replace(/[^0-9]/g, '')}`;

export function projectEnquiryUrl(title) {
  const message = `Hi Property Gallery, I'm interested in ${title}. Could you share more details about pricing, availability, and how to schedule a site visit? Thank you!`;
  return `${WA_URL}?text=${encodeURIComponent(message)}`;
}
