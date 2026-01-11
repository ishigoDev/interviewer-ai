'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface IFormInput {
  resume: FileList;
}

export function ResumeUploadForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormInput>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (data: IFormInput) => {
    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', data.resume[0]);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        // Handle successful upload
        // console.log('File uploaded successfully');
      } else {
        const data = await response.json();
        setError(data.error || 'Something went wrong.');
      }
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[550px]">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Upload Your Resume</CardTitle>
          <CardDescription>Upload your resume to get started</CardDescription>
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
              {errors.resume && (
                <p className="text-red-500">{errors.resume.message}</p>
              )}
            </div>
            {error && <p className="text-red-500">{error}</p>}
            <Button className="w-full" type="submit" disabled={loading}>
              {loading ? (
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
