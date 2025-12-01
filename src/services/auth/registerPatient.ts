/* eslint-disable @typescript-eslint/no-explicit-any */

import { serverFetch } from '@/lib/server-fetch';
import { zodValidator } from '@/lib/zodValidator';
import { registerPatientValidationZodSchema } from '@/zod/auth.validation';
import { loginUser } from './loginUser';

export const registerPatient = async (
  _currentState: any,
  formData: any
): Promise<any> => {
  try {
    const payload = {
      name: formData.get('name'),
      address: formData.get('address'),
      email: formData.get('email'),
      password: formData.get('password'),
      confirmPassword: formData.get('confirmPassword'),
    };

    if (
      zodValidator(payload, registerPatientValidationZodSchema).success ===
      false
    ) {
      return zodValidator(payload, registerPatientValidationZodSchema);
    }

    const validatedPayload: any = zodValidator(
      payload,
      registerPatientValidationZodSchema
    ).data;

    const registerData = {
      password: validatedPayload.password,
      patient: {
        name: validatedPayload.name,
        address: validatedPayload.address,
        email: validatedPayload.email,
      },
    };

    const newFormData = new FormData();
    newFormData.append('data', JSON.stringify(registerData));

    if (formData.get('file')) {
      newFormData.append('file', formData.get('file') as File);
    }

    const res = await serverFetch.post('/user/create-patient', {
      body: newFormData,
    });

    const result = await res.json();

    if (result.success) {
      loginUser(_currentState, formData);
    }

    return result;
  } catch (error: any) {
    if (error?.digest?.startsWith('NEXT_REDIRECT')) {
      throw error;
    }
    console.error(error);
    return { error: 'Registration failed' };
  }
};
