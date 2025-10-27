import { prisma } from "@/lib/db/prisma";
import { toUserCreateInput } from "@/lib/schema";

export async function createUser(data: unknown) {
  return await prisma.user.create({
    data: await toUserCreateInput(data),
  });
}

export async function updateOrCreateUser(data: unknown) {
  const userUpsert = await toUserCreateInput(data);
  await prisma.user.upsert({
    where: { email: userUpsert.email },
    update: {},
    create: userUpsert,
  });
}
