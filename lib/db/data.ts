import { Prisma } from "@/app/generated/prisma";

export const users: Prisma.UserCreateInput[] = [
  {
    email: "alice@blue.io",
    password: "spice1234",
    name: "Alice",
  },
];

const sessionExpiry: number = Date.now() + 2 * 60 * 60 * 1000; //2 hr long sessions

export const sessions: Prisma.SessionCreateInput[] = [
  {
    sessionToken: "session-token-alice-123",
    accessToken: "access-token-alice-123",
    expires: new Date(sessionExpiry),
    user: {
      connect: {
        email: "alice@blue.io",
      },
    },
  },
];
