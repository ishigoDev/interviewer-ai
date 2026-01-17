export const createEmailPayload = (
  to: string,
  subject: string,
  html: string
) => {
  return {
    from: process.env.SENDER_EMAIL,
    to,
    subject,
    html,
  };
};
