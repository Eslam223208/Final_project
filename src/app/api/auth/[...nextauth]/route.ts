import NextAuth, { AuthOptions, Session } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

interface Credentials {
  email: string;
  password: string;
}

// Extend the NextAuth types to include role
declare module "next-auth" {
  interface Session {
    accessToken?: string;
  }

  interface User {
    role?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string;
    accessToken?: string;
    user?: {
      
      name: string;
      email: string;
      role: string;
    };
  }
}

const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(
        credentials: Record<"email" | "password", string> | undefined,
        req: any
      ): Promise<any> {
        if (!credentials?.email || !credentials?.password) return null;

        const res = await fetch(
          "https://ecommerce.routemisr.com/api/v1/auth/signin",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          }
        );

        const data = await res.json();

        if (!res.ok) throw new Error(data.message || "Login failed");

        // Return the user object directly (NextAuth expects User type)
        return {
           // Add id field required by NextAuth
          name: data.user.name,
          email: data.user.email,
          role: data.user.role ?? "user",
          token: data.token, // Keep token for JWT callback
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user, trigger }) {
      // عند تسجيل الدخول، احفظ التوكن الحقيقي من API الخارجي
      if (user) {
        token.accessToken = (user as any).token; // Token is stored in user temporarily
        token.user = {
          
          name: user.name!,
          email: user.email!,
          role: user.role!,
        };
      }
      // Ensure accessToken is always returned (for subsequent requests)
      return token;
    },

    async session({ session, token }) {
      session.user = token.user!;
      session.accessToken = token.accessToken;
      return session;
    },
  },

  pages: {
    signIn: "/auth/login",
  },

  session: {
    strategy: "jwt",
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
