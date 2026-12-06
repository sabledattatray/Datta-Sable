import { NextRequest, NextResponse } from 'next/server';
import { generateSecret, generateURI, verifySync } from 'otplib';
import QRCode from 'qrcode';
import { z } from 'zod';
import { customer, sameOrigin } from '@/lib/commerce/access';
import { CommerceError } from '@/lib/commerce/shared';
import { rateLimit } from '@/lib/security';
import { logger } from '@/lib/logger';

export const dynamic = 'force-dynamic';

const privateHeaders = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
};

const MfaVerifySchema = z.object({
  token: z.string().min(1).max(32),
  secret: z.string().min(16).max(256),
});

export async function GET(req: NextRequest) {
  try {
    const actor = await customer(true);
    if (!rateLimit(`mfa:get:${actor.id}`, 30)) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429, headers: privateHeaders });
    }

    const { searchParams } = new URL(req.url);
    const existingSecret = searchParams.get('secret');
    
    // Use existing secret or generate new 20-byte base32 secret
    const secret = (existingSecret && existingSecret.length >= 16)
      ? existingSecret.trim().toUpperCase()
      : generateSecret();

    const label = 'Datta Sable Admin';
    const issuer = 'Datta Sable';
    const uri = generateURI({
      secret,
      label,
      issuer,
    });

    const qrCode = await QRCode.toDataURL(uri, {
      width: 220,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    });

    return NextResponse.json({
      secret,
      uri,
      qrCode,
      issuer,
      label,
    }, { headers: privateHeaders });
  } catch (err: unknown) {
    if (err instanceof CommerceError) {
      return NextResponse.json({ error: err.message }, { status: err.status, headers: privateHeaders });
    }
    logger.error('admin.mfa.qr_failed', { err });
    return NextResponse.json({ error: 'Failed to generate MFA setup' }, { status: 500, headers: privateHeaders });
  }
}

export async function POST(req: NextRequest) {
  try {
    const actor = await customer(true);
    sameOrigin(req);
    if (!rateLimit(`mfa:post:${actor.id}`, 10)) {
      return NextResponse.json({ valid: false, error: 'Too many verification attempts. Please wait.' }, { status: 429, headers: privateHeaders });
    }

    const rawBody = await req.json();
    const parsed = MfaVerifySchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ valid: false, error: 'Token and secret are required' }, { status: 400, headers: privateHeaders });
    }
    const { token, secret } = parsed.data;

    const cleanToken = String(token).replace(/\D/g, '').trim();
    const cleanSecret = String(secret).replace(/\s/g, '').toUpperCase().trim();

    if (cleanToken.length !== 6) {
      return NextResponse.json({ valid: false, error: 'Please enter a 6-digit code' }, { status: 400, headers: privateHeaders });
    }

    const nowSec = Math.floor(Date.now() / 1000);
    // Allow 60 seconds tolerance for drift between server clock and user's phone clock
    const result = verifySync({
      secret: cleanSecret,
      token: cleanToken,
      epoch: nowSec,
      epochTolerance: 60,
    });

    if (result && result.valid) {
      return NextResponse.json({ valid: true, message: 'Code verified successfully' }, { headers: privateHeaders });
    }

    return NextResponse.json(
      {
        valid: false,
        error: 'Invalid 6-digit code. Please verify the code on your Google Authenticator app and ensure your phone time is accurate.',
      },
      { status: 400, headers: privateHeaders }
    );
  } catch (err: unknown) {
    if (err instanceof CommerceError) {
      return NextResponse.json({ valid: false, error: err.message }, { status: err.status, headers: privateHeaders });
    }
    logger.error('admin.mfa.verify_failed', { err });
    return NextResponse.json({ valid: false, error: 'Verification failed' }, { status: 500, headers: privateHeaders });
  }
}
