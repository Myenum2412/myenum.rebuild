import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';

const newsletterSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  name: z.string().optional(),
  source: z.string().optional(),
  message: z.string().optional(),
});

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const d = newsletterSchema.parse(body);

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.FROM_EMAIL;

    if (!apiKey || !fromEmail) {
      console.error('Missing Resend config');
      return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
    }

    const resend = new Resend(apiKey);

    const isWhatsApp = d.source === 'whatsapp_widget';
    const sourceLabel = isWhatsApp ? 'WhatsApp inquiry' : (d.source || 'Newsletter signup');

    const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;line-height:1.6;color:#1a1a1a;max-width:600px;margin:0 auto;padding:20px;background-color:#f5f5f4;">

  <div style="background-color:#115e59;padding:26px 24px;border-radius:10px 10px 0 0;">
    <h1 style="color:#fff;margin:0;font-size:18px;font-weight:600;">New lead captured</h1>
    <p style="color:rgba(255,255,255,0.75);margin-top:5px;font-size:13px;">${sourceLabel} &middot; ${new Date().toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short' })}</p>
  </div>

  <div style="background-color:#fff;padding:26px 30px;border-radius:0 0 10px 10px;border:1px solid #e7e5e4;border-top:none;">

    <div style="margin-bottom:22px;">
      <h2 style="color:#115e59;font-size:14px;margin:0 0 8px;padding-bottom:5px;border-bottom:1px solid #e7e5e4;font-weight:600;">Lead information</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:5px 0;color:#78716c;width:120px;font-weight:500;">Name:</td><td style="padding:5px 0;color:#1c1917;font-weight:600;">${escapeHtml(d.name || 'Not provided')}</td></tr>
        <tr style="background:#fafaf9;"><td style="padding:5px 0;color:#78716c;font-weight:500;">Email:</td><td style="padding:5px 0;"><a href="mailto:${d.email}" style="color:#115e59;text-decoration:none;font-weight:500;">${escapeHtml(d.email)}</a></td></tr>
        <tr><td style="padding:5px 0;color:#78716c;font-weight:500;">Source:</td><td style="padding:5px 0;"><span style="background-color:#f5f5f4;padding:3px 10px;border-radius:5px;font-size:12px;font-weight:500;color:#57534e;">${escapeHtml(sourceLabel)}</span></td></tr>
      </table>
    </div>

    ${d.message ? `
    <div style="margin-bottom:22px;">
      <h2 style="color:#115e59;font-size:14px;margin:0 0 8px;padding-bottom:5px;border-bottom:1px solid #e7e5e4;font-weight:600;">Message</h2>
      <div style="background-color:#fafaf9;padding:14px;border-radius:8px;border-left:3px solid #115e59;">
        <p style="margin:0;color:#44403c;white-space:pre-wrap;font-style:italic;line-height:1.6;">"${escapeHtml(d.message)}"</p>
      </div>
    </div>` : ''}

    <div style="text-align:center;padding-top:10px;border-top:1px solid #e7e5e4;">
      <a href="mailto:${d.email}" style="background-color:#115e59;color:#fff;padding:9px 20px;border-radius:7px;text-decoration:none;font-weight:500;font-size:13px;display:inline-block;margin:3px;">Reply to lead</a>
    </div>
  </div>

  <div style="text-align:center;margin-top:18px;color:#a8a29e;font-size:11px;">
    <p>&copy; ${new Date().getFullYear()} MyEnum &mdash; Automation notification</p>
    <p>Auto-generated from ${isWhatsApp ? 'WhatsApp widget' : 'newsletter form'} at myenum.in</p>
  </div>
</body></html>`;

    const result = await resend.emails.send({
      from: `MyEnum Notifications <${fromEmail}>`,
      to: 'developer@myenum.in',
      replyTo: d.email,
      subject: `[Lead] ${sourceLabel} — ${d.name || 'Visitor'} (${new Date().toLocaleDateString('en-IN')})`,
      html,
    });

    if (result.error) {
      console.error('Resend error:', result.error);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }

    return NextResponse.json({ message: 'Lead captured and email sent' }, { status: 200 });

  } catch (error) {
    console.error('Newsletter/WhatsApp lead error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.issues }, { status: 400 });
    }

    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
