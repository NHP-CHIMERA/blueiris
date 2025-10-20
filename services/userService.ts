import { prisma } from "@/lib/db/prisma";

export async function createUser(data: { email: string; password: string }) {
  return prisma.user.create({
    data,
  });
}
