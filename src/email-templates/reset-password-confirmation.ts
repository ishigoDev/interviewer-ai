export function getResetPasswordConfirmationTemplate() {
  return `
    <div style="font-family: sans-serif; line-height: 1.5;">
      <h1>Password Reset Successfully</h1>
      <p>Your password has been successfully reset. You can now login with your new password.</p>
      <p style="margin-top: 20px; font-size: 12px; color: #666;">
        If you didn't perform this action, please contact our support immediately.
      </p>
    </div>
  `;
}
