import { NextResponse, NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';
import { rateLimit, logAudit } from '@/lib/security';

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Invalid email address").max(254),
  subject: z.string().trim().max(160).nullish().or(z.literal("")),
  message: z.string().trim().min(1, "Message cannot be empty").max(10000),
  business: z.string().trim().max(160).optional(),
  phone: z.string().trim().max(40).optional(),
  website: z.union([z.literal(''), z.string().url().max(300).refine(value => /^https?:\/\//i.test(value), 'Use an http or https website address')]).optional(),
  budget: z.string().trim().max(100).optional(),
  timeline: z.string().trim().max(100).optional(),
  contactMethod: z.enum(['', 'Email', 'Phone', 'WhatsApp']).optional(),
  attribution: z.string().max(300).regex(/^[\w .:=/-]*$/).optional(),
  honeypot: z.string().max(200).optional(),
  inquiry: z.boolean().optional(),
}).superRefine((data, context) => {
  if (data.inquiry && !data.subject?.trim()) context.addIssue({ code: 'custom', path: ['subject'], message: 'Please choose a project type.' });
});

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
    
    // Rate limit: 3 messages per minute
    if (!rateLimit(`contact:${ip}`, 3)) {
      await logAudit({ action: 'CONTACT_FORM_ABUSE', status: 'FAILURE', details: `Rate limit exceeded for IP: ${ip}`, req });
      return NextResponse.json({ message: "Too many requests. Please try again in a minute." }, { status: 429 });
    }

    const body = await req.json();
    const validatedData = contactSchema.parse(body);
    if (validatedData.honeypot) return NextResponse.json({ message: 'Unable to accept this submission.' }, { status: 400 });
    const context = [
      ['Business', validatedData.business], ['Phone / WhatsApp', validatedData.phone],
      ['Existing website', validatedData.website], ['Budget', validatedData.budget],
      ['Timeline', validatedData.timeline], ['Preferred contact', validatedData.contactMethod],
      ['Campaign attribution', validatedData.attribution],
    ].filter(([, value]) => Boolean(value)).map(([label, value]) => `${label}: ${value}`).join('\n');

    // Try Prisma first
    try {
      const message = await (prisma as any).contactMessage.create({
        data: {
          name: validatedData.name,
          email: validatedData.email,
          subject: validatedData.subject || "No Subject",
          message: context ? `${validatedData.message}\n\n--- Project context ---\n${context}` : validatedData.message,
        },
      });

      // Audit logging is secondary to the durable message save. Its failure must
      // not tell the visitor the saved message failed and invite duplicate sends.
      await logAudit({ action: 'CONTACT_FORM_SUBMIT', status: 'SUCCESS', details: `Message from ${validatedData.email}`, req }).catch(() => {});
      return NextResponse.json({ message: "Success", id: message.id }, { status: 201 });
    } catch {
      // Serverless local files are not durable message storage. Never report a
      // successful send when the database did not accept the message.
      await logAudit({ action: 'CONTACT_FORM_SAVE_FAILURE', status: 'FAILURE', details: 'Durable inquiry storage unavailable.', req }).catch(() => {});
      return NextResponse.json(
        { message: "Your message could not be saved. Please try again or email info@dattasable.com." },
        { status: 503 }
      );
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: error.issues[0].message }, { status: 400 });
    }
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
