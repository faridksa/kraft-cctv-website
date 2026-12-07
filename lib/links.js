// Phone and WhatsApp links, built from the business details so a number is changed in one place only.
export const telHref = (phone) => `tel:${String(phone || '').replace(/[^\d+]/g, '')}`;
export const waHref = (number, text) =>
  `https://wa.me/${String(number || '').replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const mapSrc = (query) => `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=13&output=embed`;
export const mapLink = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
