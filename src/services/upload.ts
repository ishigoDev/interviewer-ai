import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export const useUploadResume = () => {
  const router = useRouter();
  return useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await axios.post('/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Resume uploaded successfully!');
      router.replace('/dashboard');
    },
    onError: (error: any) => {
      const message =
        error.response?.data?.error ||
        error.message ||
        'An error occurred while uploading the resume.';
      toast.error(message);
    },
  });
};
