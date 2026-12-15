import { z } from 'zod';

export const verificationCodeSchema = z.object({
  code: z.string().min(6, 'Enter your 6-digit code'),
});
