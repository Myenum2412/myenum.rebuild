import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  country: z.string().min(1, 'Country is required'),
  state: z.string().min(1, 'State is required'),
  city: z.string().optional(),
  phoneCountryCode: z.string().min(1, 'Phone country code is required'),
  phone: z.string().min(7, 'Phone must be at least 7 digits'),
  service: z.string().min(1, 'Please select a service'),
  dateRange: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');

/* The site's enquiry form posts FormData with six fields:
   name, email, phone, location, service, message. JSON posts keep working. */
function fromForm(f: FormData) {
  const str = (k: string) => String(f.get(k) ?? '').trim();
  const phoneRaw = str('phone').replace(/[^\d+\s]/g, '');
  const m = phoneRaw.match(/^(\+\d{1,4})\s*(.*)$/);
  const parts = str('location').split(',').map((x) => x.trim()).filter(Boolean);
  return {
    name: str('name'),
    email: str('email'),
    country: parts.length > 1 ? parts[parts.length - 1] : 'Not given',
    state: parts[0] || 'Not given',
    city: parts.length > 2 ? parts.slice(1, -1).join(', ') : undefined,
    phoneCountryCode: m ? m[1] : '+91',
    phone: (m ? m[2] : phoneRaw).replace(/\s/g, ''),
    service: str('service'),
    message: str('message'),
  };
}

export async function POST(request: NextRequest) {
  try {
    const isJson = (request.headers.get('content-type') || '').includes('application/json');
    const body = isJson ? await request.json() : fromForm(await request.formData());
    const d = contactSchema.parse(body);

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.FROM_EMAIL;

    if (!apiKey || !fromEmail) {
      console.error('Missing Resend config:', { hasKey: !!apiKey, hasFrom: !!fromEmail });
      return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
    }

    const resend = new Resend(apiKey);

    const location = [d.city, d.state, d.country].filter(Boolean).join(', ');
    const fullPhone = `${d.phoneCountryCode} ${d.phone}`;

    const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;line-height:1.6;color:#1a1a1a;max-width:640px;margin:0 auto;padding:20px;background-color:#f5f5f4;">

  <div style="background-color:#115e59;padding:26px 24px;border-radius:10px 10px 0 0;">
    <h1 style="color:#fff;margin:0;font-size:18px;font-weight:600;">New contact lead</h1>
    <p style="color:rgba(255,255,255,0.75);margin-top:5px;font-size:13px;">MyEnum contact form &middot; ${new Date().toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short' })}</p>
  </div>

  <div style="background-color:#fff;padding:26px 30px;border-radius:0 0 10px 10px;border:1px solid #e7e5e4;border-top:none;">

    <div style="margin-bottom:22px;">
      <h2 style="color:#115e59;font-size:14px;margin:0 0 8px;padding-bottom:5px;border-bottom:1px solid #e7e5e4;font-weight:600;">Client information</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:5px 0;color:#78716c;width:120px;font-weight:500;">Name:</td><td style="padding:5px 0;color:#1c1917;font-weight:600;">${escapeHtml(d.name)}</td></tr>
        <tr style="background:#fafaf9;"><td style="padding:5px 0;color:#78716c;font-weight:500;">Email:</td><td style="padding:5px 0;"><a href="mailto:${d.email}" style="color:#115e59;text-decoration:none;font-weight:500;">${escapeHtml(d.email)}</a></td></tr>
        <tr><td style="padding:5px 0;color:#78716c;font-weight:500;">Phone:</td><td style="padding:5px 0;"><a href="tel:${fullPhone.replace(/\s/g, '')}" style="color:#115e59;text-decoration:none;font-weight:500;">${escapeHtml(fullPhone)}</a></td></tr>
        <tr style="background:#fafaf9;"><td style="padding:5px 0;color:#78716c;font-weight:500;">Location:</td><td style="padding:5px 0;color:#1c1917;">${escapeHtml(location)}</td></tr>
      </table>
    </div>

    <div style="margin-bottom:22px;">
      <h2 style="color:#115e59;font-size:14px;margin:0 0 8px;padding-bottom:5px;border-bottom:1px solid #e7e5e4;font-weight:600;">Service details</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:5px 0;color:#78716c;width:120px;font-weight:500;">Service:</td><td style="padding:5px 0;color:#1c1917;font-weight:600;">${escapeHtml(d.service)}</td></tr>
        ${d.dateRange ? `<tr style="background:#fafaf9;"><td style="padding:5px 0;color:#78716c;font-weight:500;">Preferred date:</td><td style="padding:5px 0;color:#1c1917;">${escapeHtml(d.dateRange)}</td></tr>` : ''}
        <tr style="${d.dateRange ? '' : 'background:#fafaf9;'}"><td style="padding:5px 0;color:#78716c;font-weight:500;">Submitted:</td><td style="padding:5px 0;color:#1c1917;">${new Date().toLocaleString('en-IN')}</td></tr>
      </table>
    </div>

    <div style="margin-bottom:22px;">
      <h2 style="color:#115e59;font-size:14px;margin:0 0 8px;padding-bottom:5px;border-bottom:1px solid #e7e5e4;font-weight:600;">Message</h2>
      <div style="background-color:#fafaf9;padding:14px;border-radius:8px;border-left:3px solid #115e59;">
        <p style="margin:0;color:#44403c;white-space:pre-wrap;font-style:italic;line-height:1.6;">"${escapeHtml(d.message)}"</p>
      </div>
    </div>

    <div style="text-align:center;padding-top:10px;border-top:1px solid #e7e5e4;">
      <a href="mailto:${d.email}" style="background-color:#115e59;color:#fff;padding:9px 20px;border-radius:7px;text-decoration:none;font-weight:500;font-size:13px;display:inline-block;margin:3px;">Reply to client</a>
      <a href="tel:${fullPhone.replace(/\s/g, '')}" style="background-color:#1c1917;color:#fff;padding:9px 20px;border-radius:7px;text-decoration:none;font-weight:500;font-size:13px;display:inline-block;margin:3px;">Call client</a>
    </div>
  </div>

  <div style="text-align:center;margin-top:18px;color:#a8a29e;font-size:11px;">
    <p>&copy; ${new Date().getFullYear()} MyEnum &mdash; Lead notification</p>
    <p>Auto-generated from contact form at myenum.in</p>
  </div>
</body></html>`;

    const result = await resend.emails.send({
      from: `MyEnum Website <${fromEmail}>`,
      to: 'developer@myenum.in',
      replyTo: d.email,
      subject: `[Lead] ${d.service} — ${d.name} (${d.country})`,
      html,
    });

    if (result.error) {
      console.error('Resend error:', result.error);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }

    console.log('Contact email sent:', result.data?.id);
    return NextResponse.json({ message: 'Email sent successfully', messageId: result.data?.id }, { status: 200 });

  } catch (error) {
    console.error('Contact form error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.issues }, { status: 400 });
    }

    return NextResponse.json(
      { error: 'Failed to send email', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
