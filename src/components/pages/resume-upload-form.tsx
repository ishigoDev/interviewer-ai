'use client';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { HandMetal, Loader2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useSession } from 'next-auth/react';
import { toast } from 'react-hot-toast';
import { useUploadResume } from '@/services/upload';

interface IFormInput {
  resume: FileList;
}

export function ResumeUploadForm() {
  const { data: session } = useSession();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormInput>();

  const { mutate, isPending } = useUploadResume();

  useEffect(() => {
    if (errors.resume?.message) {
      toast.error(errors.resume.message);
    }
  }, [errors.resume]);

  const onSubmit = (data: IFormInput) => {
    const formData = new FormData();
    formData.append('file', data.resume[0]);
    mutate(formData);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[550px]">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="flex">
            Hi {session?.user?.name} !{' '}
            <HandMetal className="ml-[10px]" color="#ff8000" />
          </CardTitle>
          <CardDescription>
            Please Upload your resume to get started
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="resume">Resume</Label>
              <Input
                id="resume"
                type="file"
                {...register('resume', {
                  required: 'Please select a file to upload.',
                })}
              />
            </div>
            <Button className="w-full" type="submit" disabled={isPending}>
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                'Upload'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
