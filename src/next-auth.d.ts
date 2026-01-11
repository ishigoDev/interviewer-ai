import { DefaultSession } from 'next-auth';
import { ResumeEmbedding } from '@/generated/prisma/client';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      hasResume: boolean;
    } & DefaultSession['user'];
  }

  interface User {
    resumeContext: ResumeEmbedding[];
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    hasResume: boolean;
    id: string;
  }
}
