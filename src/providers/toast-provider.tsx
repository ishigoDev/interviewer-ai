'use client';

import { Toaster } from 'react-hot-toast';

export default function ToastProvider() {
  return (
    <Toaster
      toastOptions={{
        className: '',
        duration: 5000,
        removeDelay: 1000,
        style: {
          background: '#737373',
          color: '#fff',
        },
      }}
    />
  );
}
