import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

interface ForgotPasswordPayload {
  email: string;
}

interface ResetPasswordPayload {
  password: string;
  token: string;
}

const forgotPassword = async (payload: ForgotPasswordPayload) => {
  const { data } = await axios.post('/api/forgot-password', payload);
  return data;
};

const resetPassword = async (payload: ResetPasswordPayload) => {
  const { data } = await axios.post('/api/reset-password', payload);
  return data;
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: forgotPassword,
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: resetPassword,
  });
};
