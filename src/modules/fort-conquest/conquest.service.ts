import { prisma } from '@/db/prisma';
import { Prisma } from '@prisma/client';
// import { Prisma } from '@/generated/prisma/client';

// type Member = Prisma.MemberGetPayload<{}>;

type CreateTeam = Prisma.TeamCreateInput;
// type TeamPreview = Prisma.TeamGetPayload<{
//   select: {
//     id: true;
//     member_id: true;
//     date: true;
//   };
// }>;

type CreateTeamDTO = {
  power?: number;
  fortress?: number;
  faction?: number;
  member_id: number;
};

export const getCurrentEventTeams = async () => {
  try {
    const teams = await prisma.team.findMany({
      select: {
        id: true,
        power: true,
        faction: true,
        fortress: true,
        member: {
          select: {
            nickname: true,
          },
        },
      },
      where: {
        is_ongoing: true,
      },
      orderBy: {
        fortress: 'asc',
      },
    });

    const teamsGroupedBcyFortress = teams.reduce(
      (acc, team) => {
        if (!team.fortress) return acc;
        const fortress_key = `fortress_${team.fortress}`;
        if (!acc[fortress_key]) acc[fortress_key] = [];
        acc[fortress_key].push(team);
        return acc;
      },
      {} as Record<string, typeof teams>,
    );

    return { success: true, data: teamsGroupedBcyFortress };
  } catch (error) {
    console.error('Service error:', error);
    return { success: false, error: 'Database query failed' };
  }
};

export const createTeam = async (data: CreateTeamDTO) => {
  return prisma.team.create({
    data: {
      power: data.power,
      fortress: data.fortress,
      faction: data.faction,
      is_ongoing: true,
      date: new Date('2026-05-16'), //Change later it should come from fe
      member: {
        connect: {
          id: data.member_id,
        },
      },
    },
  });
};
