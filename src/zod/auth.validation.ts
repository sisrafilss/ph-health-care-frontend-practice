import z from 'zod';

export const loginValidationZodSchema = z.object({
  email: z.email('Invalid email address'),
  password: z
    .string('Password is required')
    .min(6, {
      error: 'Password is required and must be at least 6 characters long',
    })
    .max(100, {
      error: 'Password must be at most 100 characters long',
    }),
});

export const registerPatientValidationZodSchema = z
  .object({
    name: z
      .string('Name is required')
      .min(2, { message: 'Name must be at least 2 characters long' })
      .max(100, { message: 'Name must be at most 100 characters long' }),
    address: z
      .string('Address is required')
      .min(5, { message: 'Address must be at least 5 characters long' })
      .max(200, { message: 'Address must be at most 200 characters long' })
      .optional(),
    email: z.email('Invalid email address'),
    password: z
      .string('Password is required')
      .min(6, {
        message: 'Password is required and must be at least 6 characters long',
      })
      .max(100, {
        message: 'Password must be at most 100 characters long',
      }),
    confirmPassword: z.string('Confirm Password is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });
