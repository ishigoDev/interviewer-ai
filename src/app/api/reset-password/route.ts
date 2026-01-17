// app/api/auth/reset-password/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import bcrypt from 'bcrypt';
import { getResetPasswordConfirmationTemplate } from '@/email-templates/reset-password-confirmation';
import { createEmailPayload } from '@/email-templates/email';
import { transporter } from '@/lib/transporter';

export async function POST(req: Request) {
  try {
    const { token, password } = await req.json();

    if (!token || !password) {
      return NextResponse.json(
        { message: 'Missing token or new password' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findFirst({
      where: {
        resetToken: token,
        resetTokenExpiry: {
          gt: new Date(),
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        { message: 'Invalid or expired token. Please request a new link.' },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        resetToken: null,
        resetTokenExpiry: null,
      },
    });

    // Send confirmation email
    const htmlContent = getResetPasswordConfirmationTemplate();
    const emailPayload = createEmailPayload(
      user.email,
      'Your Password Has Been Reset',
      htmlContent
    );
    await transporter.sendMail(emailPayload);

    return NextResponse.json(
      {
        message: 'Password reset successfully. You can now login.',
        redirect: '/login',
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: 'Something went wrong resetting your password.', error },
      { status: 500 }
    );
  }
}
