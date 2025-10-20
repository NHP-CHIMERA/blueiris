import { prisma } from "@/lib/db/prisma";
export async function addParty(data: { partyName: string }) {
  return prisma.party.create({
    data,
  });
}
export async function addMulitpleParties(data: { partyName: string }[]) {
  return prisma.party.createMany({
    data,
  });
}
