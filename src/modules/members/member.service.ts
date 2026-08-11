import { prisma } from '@/db/prisma';
import { Prisma } from '@prisma/client';
// import { Prisma } from '@/generated/prisma/client';

type Member = Prisma.MemberGetPayload<{}>;

type MemberWithTeams = {
  id: number;
  nickname: string | null;
  teams: {
    date: Date | null;
  }[];
};

type CreateMember = Prisma.MemberCreateInput;

export const getAllMembers = async () => {
  try {
    const membersWithLatestDate = await prisma.member.findMany({
      select: {
        id: true,
        nickname: true,
        teams: {
          select: {
            date: true,
          },
          orderBy: {
            date: 'desc',
          },
          take: 1,
        },
      },
    });

    const memberLatestDates = membersWithLatestDate.map(
      (member: MemberWithTeams) => ({
        member_id: member.id,
        latestDate: member.teams[0]?.date ?? null,
      }),
    );

    const results = await Promise.all(
      memberLatestDates.map(
        async ({
          member_id,
          latestDate,
        }: {
          member_id: number;
          latestDate: Date | null;
        }) => {
          if (!latestDate) return null;

          const teams = await prisma.team.findMany({
            where: {
              member_id,
              date: latestDate,
            },
            include: {
              member: true,
            },
          });

          return {
            member_id,
            memberName: teams[0]?.member.nickname,
            latestDate,
            teams,
          };
        },
      ),
    );

    return { success: true, data: results };
  } catch (error) {
    console.error('Service error:', error);
    return { success: false, error: 'Database query failed' };
  }
};

export const createMember = async (data: CreateMember) => {
  return prisma.member.create({
    data,
  });
};
