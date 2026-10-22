/* ==============================================
   Contact details: single source for the whole site
   ============================================== */

export const WHATSAPP_NUMBER = '966509275257'; // International format, no + or spaces
export const PHONE_DISPLAY = '0509275257';
export const PHONE_TEL = '+966509275257';
export const EMAIL = 'info@masteraccount.co';

export const ADDRESS = '6143 طريق الملك عبدالعزيز، حي العارض، الرياض 13342';
export const WORKING_HOURS = 'الأحد – الخميس | 9:00 صباحاً حتى 5:00 مساءً';
export const RESPONSE_TIME = 'يتم الرد على الاستفسارات خلال يوم عمل واحد';

const mapsQuery = encodeURIComponent('شركة الحساب الرئيسي لخدمات المحاسبة، حي العارض، الرياض');
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

export const COMMERCIAL_REGISTRATION = '7042366190';
export const VAT_NUMBER = '312633331600003';

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/masteraccount/' },
  { name: 'Instagram', url: 'https://www.instagram.com/masteraccount_co/' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61575398584571' },
];

// Builds a WhatsApp link with a pre-filled message
export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;