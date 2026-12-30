import { prisma } from '@/db/prisma';
import { Prisma } from '@prisma/client';
// import { Prisma } from '@/generated/prisma/client';

type Member = Prisma.MemberGetPayload<{}>;

type MemberWithTeams = {
  id: number;
  nickname: string | null;
  teams: {
    event: {
      date: Date | null;
    };
  }[];
};

type CreateMember = Prisma.MemberCreateInput;

export const getAllMembers = async () => {
  try {
    const membersWithLatestDate = await prisma.member.findMany({
      where: {
        is_archieved: false,
        // teams: { some: {} },
      },
      select: {
        id: true,
        nickname: true,
        teams: {
          select: {
            event: {
              select: {
                date: true,
              },
            },
          },
          orderBy: {
            event: { date: 'desc' },
          },
          take: 1,
          include: { event: true },
        },
      },
    });

    const memberLatestDates = membersWithLatestDate.map(
      (member: MemberWithTeams) => ({
        member_id: member.id,
        latestDate: member.teams[0]?.event?.date ?? null,
        nickname: member.nickname,
      }),
    );

    const results = await Promise.all(
      memberLatestDates.map(
        async ({
          member_id,
          latestDate,
          nickname,
        }: {
          member_id: number;
          latestDate: Date | null;
          nickname: string | null;
        }) => {
          // if (!latestDate) return null;

          const teams = await prisma.team.findMany({
            where: {
              member_id,
              date: latestDate,
            },
          });

          return {
            member_id,
            nickname,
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
