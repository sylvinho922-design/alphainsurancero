/**
 * Generates a unique reference code: #ALPH-XXXX
 * Used to correlate email notifications with WhatsApp messages.
 */
export function generateRefCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no ambiguous chars
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `#ALPH-${code}`;
}
