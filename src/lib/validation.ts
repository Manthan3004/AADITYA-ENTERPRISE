import { z } from 'zod';

export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(100),
  company: z.string().trim().max(150).default(''),
  email: z.string().trim().pipe(z.email('Please enter a valid email address')).pipe(z.string().max(200)),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[0-9+()\-\s]*$/, 'Phone can only contain digits, spaces and + ( ) -')
    .default(''),
  interest: z.string().trim().max(200).default(''),
  message: z.string().trim().min(10, 'Please describe your requirement (at least 10 characters)').max(3000),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(200).default(''),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
