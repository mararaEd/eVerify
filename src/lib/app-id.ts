import { prisma } from "./prisma";

export async function generateApplicationId(): Promise<string> {
  const year = new Date().getFullYear();
  const prefix = `APP-`;
  const suffix = `-${year}`;

  const latest = await prisma.application.findFirst({
    where: { id: { endsWith: suffix } },
    orderBy: { id: "desc" },
  });

  let nextNum = 1;
  if (latest) {
    const match = latest.id.match(/APP-(\d+)-/);
    if (match) nextNum = parseInt(match[1], 10) + 1;
  }

  return `${prefix}${String(nextNum).padStart(4, "0")}${suffix}`;
}
