'use client';

import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { IAInputs } from '../ui/ia-inputs';
import { useResetPassword } from '@/services/reset-password';
import { toast } from 'react-hot-toast';
import { useSearchParams } from 'next/navigation';

export type ResetPasswordFormInputs = {
  password: string;
  confirmPassword: string;
};

export default function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ResetPasswordFormInputs>();

  const { mutate, isPending } = useResetPassword();

  const onSubmit = (data: ResetPasswordFormInputs) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (!token) {
      toast.error('Invalid or expired token');
      return;
    }
    mutate(
      { password: data.password, token },
      {
        onSuccess: (data) => {
          toast.success(data.message);
          reset();
          if (data.redirect) {
            window.location.href = data.redirect;
          }
        },
        onError: () => {
          toast.error('Something went wrong. Please try again.');
        },
      }
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[550px]">
      <div className="p-6 rounded-lg w-96 bg-white/5">
        <h1 className="text-2xl font-bold mt-4 mb-2 text-left text-white">
          Reset Password
        </h1>
        <p className="text-gray-300 text-[14px] mb-5">
          Enter your new password
        </p>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-6 mb-5"
        >
          <IAInputs
            name="password"
            label="Password"
            register={register}
            validation={{ required: 'Password is required' }}
            errors={errors}
            type="password"
            placeholder="Enter your new password"
          />
          <IAInputs
            name="confirmPassword"
            label="Confirm Password"
            register={register}
            validation={{ required: 'Please confirm your password' }}
            errors={errors}
            type="password"
            placeholder="Confirm your new password"
          />
          <Button
            className="w-full text-white font-bold py-2 px-4 rounded-md"
            size="lg"
            disabled={isPending}
          >
            {isPending ? 'Resetting password...' : 'Reset Password'}
          </Button>
        </form>
        <div className="text-center">
          <p className="text-white">
            Remember your password?{' '}
            <a href="/login" className="text-[#ff9e3d] hover:text-[#ff9e3d]">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
