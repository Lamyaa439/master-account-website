/* ==============================================
   Contact details: single source for the whole site
   ============================================== */

export const WHATSAPP_NUMBER = '966509275257'; // International format, no + or spaces
export const PHONE_DISPLAY = '0509275257';
export const EMAIL = 'info@masteraccount.co';

// Builds a WhatsApp link with a pre-filled message
export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;