import { Request } from 'express';

import { prisma } from '@/db/prisma';
import { Prisma } from '@prisma/client';
import { connect } from 'node:http2';
// import { Prisma } from '@/generated/prisma/client';

// type Member = Prisma.MemberGetPayload<{}>;

type CreateTeam = Prisma.TeamCreateInput;

type CreateTeamDTO = {
  power?: number;
  fortress?: number;
  faction?: number;
  member_id: number;
  event_id: number;
};

// export const createEvent = async (data: CreateTeamDTO) => {
//   return prisma.event.create({
//     data: {
//       is_ongoing: true,
//       // date: new Date('2026-05-16'),
//     },
//   });
// };

export const finishCurrentEvent = async (req: Request) => {
  const { event_id } = req.body;

  try {
    const updatedTeams = await prisma.event.update({
      where: {
        id: event_id,
      },
      data: {
        is_ongoing: false,
      },
    });
    return { success: true, data: 'Updated successfully' };
  } catch (error) {
    console.error('Service error:', error);
    return { success: false, error: 'Database query failed' };
  }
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
        fortress: true,
        power: true,
        faction: true,
      },
      where: {
        event: {
          is_ongoing: true,
        },
      },
    });

    const result = teams.map(({ member, ...rest }) => ({
      ...rest,
      nickname: member?.nickname ?? null,
    }));

    // const grouped = teams.reduce((map, team) => {
    //   if (!map.has(team.fortress)) map.set(team.fortress, []);
    //   map.get(team.fortress).push(team);
    //   return map;
    // }, new Map());

    // const result = Array.from(grouped, ([fort, players]) => ({
    //   fort,
    //   players,
    // }));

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
      member: {
        connect: {
          id: data.member_id,
        },
      },
      event: {
        connect: {
          id: data.event_id,
        },
      },
    },
  });
};
