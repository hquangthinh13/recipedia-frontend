import { z } from 'zod';

export const passwordResetRequestSchema = z.object({
  email: z.string().trim().email('Enter a valid email'),
});
