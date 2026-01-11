import NextAuth, { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt"


declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface User {
    user: {
      name: string;
      role: string;
      email: string;
    };
    token: string;
  }

  interface Session { 
    user: User['user'];
  }
}


declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
  interface JWT extends User{
    /** OpenID ID Token */
    
  }
}