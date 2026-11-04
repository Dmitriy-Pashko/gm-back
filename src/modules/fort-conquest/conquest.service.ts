import { Request } from 'express';

import { prisma } from '@/db/prisma';
import { Prisma } from '@prisma/client';
// import { Prisma } from '@/generated/prisma/client';

// type Member = Prisma.MemberGetPayload<{}>;

type CreateTeam = Prisma.TeamCreateInput;

type CreateTeamDTO = {
  power?: number;
  fortress?: number;
  faction?: number;
  member_id: number;
};

export const getCurrentEventTeams = async (req: Request) => {
  try {
    const teams = await prisma.team.findMany({
      select: {
        id: true,
        member: {
          select: {
            nickname: true,
          },
        },
        date: true,
        fortress: true,
        power: true,
        faction: true,
      },
      where: {
        is_ongoing: true,
      },
    });

    const grouped = teams.reduce((map, team) => {
      if (!map.has(team.fortress)) map.set(team.fortress, []);
      map.get(team.fortress).push(team);
      return map;
    }, new Map());

    const result = Array.from(grouped, ([fort, players]) => ({
      fort,
      players,
    }));

    return { success: true, data: result };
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
