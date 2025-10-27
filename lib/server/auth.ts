import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "../db/prisma";
import { userLoginSchema } from "../schema";
import Credentials from "next-auth/providers/credentials";
import { verifyPassword } from "./passwordHandler";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const validatedCredentials = userLoginSchema.parse(credentials);
        const user = await prisma.user.findUnique({
          where: {
            email: validatedCredentials.email,
          },
        });
        if (!user) {
          throw new Error("Invalid credentials.");
        }
        const validPassword = await verifyPassword(
          validatedCredentials.password,
          user.password
        );
        if (!validPassword) {
          throw new Error("Invalid credentials.");
        }
        return user;
      },
    }),
  ],
  session: {
    strategy: "jwt",
    // strategy: "database",
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.AUTH_SECRET,
  callbacks: {
    session({ session, user }) {
      session.user.id = user.id;
      return session;
    },
  },
});

// const { handlers, signIn, signOut, auth } = NextAuth({
//   adapter: PrismaAdapter(prisma),
//   providers: [
//     Credentials({
//       credentials: {
//         email: { label: "Email", type: "text" },
//         password: { label: "Password", type: "password" },
//       },
//       async authorize(credentials) {
//         if (!credentials?.email || !credentials?.password) return null;

//         const user = await prisma.user.findUnique({
//           where: { email: credentials.email },
//         });

//         if (!user) return null;

//         const isValid = await verifyPassword(
//           credentials.password,
//           user.password
//         );

//         if (!isValid) return null;

//         return { id: user.id.toString(), email: user.email };
//       },
//     }),
//   ],
//   session: {
//     strategy: "database",
//   },
//   pages: {
//     signIn: "/login",
//   },
//   secret: process.env.AUTH_SECRET,
// });
