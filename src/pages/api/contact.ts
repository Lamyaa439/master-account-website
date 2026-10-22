/* ==============================================
   Contact form endpoint: validates the request and emails it to the company
   This file runs on the server only (never in the browser)
   ============================================== */
import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';
import { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } from 'astro:env/server';
import { services } from '../../data/services';

export const prerender = false;

const SERVICE_TITLES = services.map((service) => service.title);

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export const POST: APIRoute = async ({ request }) => {
  const data = await request.formData();
  const get = (key: string) => String(data.get(key) ?? '').trim();

  // Spam trap: real visitors never fill this hidden field
  if (get('website')) return json({ ok: true });

  const name = get('name');
  const company = get('company');
  const service = get('service');
  const phone = get('phone');
  const email = get('email');
  const details = get('details');

  // Server-side validation (never trust the browser alone)
  if (!name || !company || !service || !phone) {
    return json({ ok: false, error: 'الرجاء تعبئة الحقول المطلوبة' }, 400);
  }
  if (!SERVICE_TITLES.includes(service)) {
    return json({ ok: false, error: 'نوع الخدمة غير صحيح' }, 400);
  }
  if (!/^05\d{8}$/.test(phone)) {
    return json({ ok: false, error: 'رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام' }, 400);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: 'البريد الإلكتروني غير صحيح' }, 400);
  }
  if (name.length > 100 || company.length > 150 || details.length > 2000) {
    return json({ ok: false, error: 'النص أطول من المسموح' }, 400);
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `"موقع الحساب الرئيسي" <${SMTP_USER}>`,
      to: CONTACT_TO,
      replyTo: email || undefined,
      subject: `طلب جديد من الموقع: ${service} — ${company}`,
      text: [
        `الاسم: ${name}`,
        `المنشأة: ${company}`,
        `الخدمة: ${service}`,
        `الجوال: ${phone}`,
        `البريد: ${email || 'لم يُذكر'}`,
        '',
        'تفاصيل الطلب:',
        details || 'لا توجد تفاصيل',
      ].join('\n'),
    });
    return json({ ok: true });
  } catch (error) {
    console.error('Contact form email failed:', error);
    return json({ ok: false, error: 'تعذّر الإرسال، حاول مرة أخرى أو تواصل معنا عبر واتساب' }, 500);
  }
};