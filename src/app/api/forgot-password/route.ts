import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import crypto from 'crypto';
import { getResetPasswordTemplate } from '@/email-templates/reset-password';
import { createEmailPayload } from '@/email-templates/email';
import { transporter } from '@/lib/transporter';

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        {
          message:
            'Oops ! Email is not registered with us. Please check it and try again.',
        },
        { status: 200 }
      );
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const passwordResetExpires = new Date(Date.now() + 3600000);

    await prisma.user.update({
      where: { email },
      data: {
        resetToken,
        resetTokenExpiry: passwordResetExpires,
      },
    });

    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${resetToken}`;

    //Email call
    const htmlContent = getResetPasswordTemplate(resetUrl);
    const emailPayload = createEmailPayload(
      email,
      'Reset Your Password',
      htmlContent
    );
    await transporter.sendMail(emailPayload);

    return NextResponse.json(
      { message: 'If an account exists, a reset link has been sent.' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: 'Something went wrong.', error },
      { status: 500 }
    );
  }
}
