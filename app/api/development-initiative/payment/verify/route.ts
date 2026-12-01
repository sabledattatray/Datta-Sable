import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { verifyRazorpayPaymentSignature } from '@/lib/development-initiative/service';

const VerifySchema = z.object({
  leadId: z.string().min(1),
  razorpayOrderId: z.string().min(1),
  razorpayPaymentId: z.string().regex(/^pay_[a-zA-Z0-9]+$/),
  razorpaySignature: z.string().length(64),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = VerifySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid payment verification payload.' }, { status: 400 });
  }

  const { leadId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = parsed.data;

  try {
    const payment = await prisma.developmentPayment.findUnique({
      where: { providerOrderId: razorpayOrderId },
    });

    if (!payment || payment.leadId !== leadId) {
      return NextResponse.json({ error: 'Payment record not found.' }, { status: 404 });
    }

    if (payment.paymentStatus === 'PAID') {
      return NextResponse.json({ ok: true, status: 'PAID', alreadyVerified: true });
    }

    const valid = verifyRazorpayPaymentSignature(razorpayOrderId, razorpayPaymentId, razorpaySignature);
    if (!valid) {
      return NextResponse.json({ error: 'Invalid payment signature.' }, { status: 400 });
    }

    await prisma.$transaction(async (tx) => {
      await tx.developmentPayment.update({
        where: { id: payment.id },
        data: {
          providerReference: razorpayPaymentId,
          paymentStatus: 'PAID',
        },
      });
      await tx.leadActivity.create({
        data: {
          leadId,
          activityType: 'PAYMENT_COMPLETED',
          description: `Razorpay discovery payment verified (${razorpayPaymentId}).`,
          performedBy: 'SYSTEM',
        },
      });
    });

    return NextResponse.json({ ok: true, status: 'PAID' });
  } catch (error) {
    console.error('Discovery payment verification failed:', error);
    return NextResponse.json({ error: 'Payment verification failed.' }, { status: 500 });
  }
}
