import GoogleProvider from "next-auth/providers/google";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

const ADMIN_EMAILS = [
  "info.dreamlandnaina@gmail.com",
  "prajwal.singh890@gmail.com",
];

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    /**
     * Runs on sign-in. Upsert the user into MongoDB and set isAdmin.
     */
    async signIn({ user }) {
      try {
        await connectDB();
        const isAdmin = ADMIN_EMAILS.includes(user.email?.toLowerCase());
        await User.findOneAndUpdate(
          { email: user.email?.toLowerCase() },
          {
            $setOnInsert: { name: user.name, email: user.email?.toLowerCase() },
            $set: { isAdmin },
          },
          { upsert: true, new: true }
        );
        return true;
      } catch (err) {
        console.error("NextAuth signIn callback error:", err);
        return false;
      }
    },

    /**
     * Enrich JWT with isAdmin so we don't hit the DB on every request.
     */
    async jwt({ token, user }) {
      if (user) {
        token.isAdmin = ADMIN_EMAILS.includes(user.email?.toLowerCase());
      }
      return token;
    },

    /**
     * Expose isAdmin on the client-side session object.
     */
    async session({ session, token }) {
      if (session.user) {
        session.user.isAdmin = token.isAdmin ?? false;
      }
      return session;
    },
  },

  pages: {
    signIn: "/",
    error: "/",
  },

  secret: process.env.NEXTAUTH_SECRET,
};
