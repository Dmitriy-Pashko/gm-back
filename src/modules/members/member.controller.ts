import { Request, Response, NextFunction } from 'express';
import * as memberService from './member.service';

export const getMembers = async (req: Request, res: Response) => {
  const result = await memberService.getAllMembers();

  if (!result.success || !result.data) {
    return res.status(500).json({ error: result.error });
  }

  return res.status(200).json({
    success: true,
    data: result.data,
    count: result.data.length,
  });
};

export const createMember = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { nickname } = req.body;
    const member = await memberService.createMember({ nickname });
    res.status(201).json(member);
  } catch (error) {
    next(error);
  }
};
