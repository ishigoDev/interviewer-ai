'use client';

import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { IAInputs } from '../ui/ia-inputs';
import { useForgotPassword } from '@/services/reset-password';
import { toast } from 'react-hot-toast';

export type ForgotPasswordFormInputs = {
  email: string;
};

export function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ForgotPasswordFormInputs>();

  const { mutate, isPending } = useForgotPassword();

  const onSubmit = (data: ForgotPasswordFormInputs) => {
    mutate(data, {
      onSuccess: (data) => {
        toast.success(data.message);
        reset();
      },
      onError: () => {
        toast.error('Something went wrong. Please try again.');
      },
    });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[550px]">
      <div className="p-6 rounded-lg w-96 bg-white/5">
        <h1 className="text-2xl font-bold mt-4 mb-2 text-left text-white">
          Want to Reset Password ?
        </h1>
        <p className="text-gray-300 text-[14px] mb-5">
          Enter registered email to reset your password
        </p>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-6 mb-5"
        >
          <IAInputs
            name="email"
            label="Email"
            register={register}
            validation={{ required: 'Email is required' }}
            errors={errors}
            type="email"
            placeholder="Enter your email"
          />
          <Button
            className="w-full text-white font-bold py-2 px-4 rounded-md"
            size="lg"
            disabled={isPending}
          >
            {isPending ? 'Sending reset link...' : 'Reset Password'}
          </Button>
        </form>
      </div>
    </div>
  );
}
