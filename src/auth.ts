import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const response = await fetch(`${process.env.API}/auth/signin`, {
          method: "POST",
          body: JSON.stringify({
            email: credentials?.email,
            password: credentials?.password,
          }),
          headers: {
            "content-type": "application/json",
          },
        });

        const payload = await response.json();
        console.log(payload);

        if (payload.message === "success") return payload;

        throw new Error(payload.message || "Incorrect email or password");
      },
    }),
  ],

  callbacks:{
    jwt: ({ token, user }) => {
      if (user) {
        token.user = user.user;
        token.token = user.token;

      }

      return token;
    },

    session:({ session, token }) => {
      session.user = token.user as {name: string; role: string; email: string; };
      return session ;
    }
  }
};
