import { Prisma } from '@prisma/client';

// 1. Define the query as a plain object, validated against Prisma's args type
export const getTeamQuery = {
  select: {
    id: true,
    member: {
      select: {
        nickname: true,
      }
    },
    date: true,
    fortress: true,
    power: true,
    faction: true,
  }
} satisfies Prisma.TeamFindManyArgs;

// // 2. Derive the result type from the query itself
// export type GetTeam = Prisma.TeamGetPayload<{ select: typeof getTeamQuery }>;

// Or, if you pass the whole query object to findMany/findUnique:
export type GetTeam = Prisma.TeamGetPayload<typeof getTeamQuery>;