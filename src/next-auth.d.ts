import { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      hasResume: boolean;
    } & DefaultSession['user'];
  }

  interface User {
    id: string;
    resumeContext: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    hasResume: boolean;
    id: string;
  }
}
