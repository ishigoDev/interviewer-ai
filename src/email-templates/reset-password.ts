export function getResetPasswordTemplate(resetUrl: string) {
  return `
    <div style="font-family: sans-serif; line-height: 1.5;">
      <h1>Reset Your Password</h1>
      <p>You requested to reset your password. Click the link below to proceed:</p>
      <a href="${resetUrl}" style="background-color: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
        Reset Password
      </a>
      <p style="margin-top: 20px; font-size: 12px; color: #666;">
        If you didn't request this, please ignore this email.
      </p>
    </div>
  `;
}
