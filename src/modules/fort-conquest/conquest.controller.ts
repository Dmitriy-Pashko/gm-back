import { Request, Response, NextFunction } from 'express';
import * as conquestService from './conquest.service';

export const getFortresses = async (req: Request, res: Response) => {
  const result = await conquestService.getCurrentEventTeams(req);

  if (!result.success || !result.data) {
    return res.status(500).json({ error: result.error });
  }

  return res.status(200).json({
    success: true,
    data: result.data,
    count: result.data.length,
  });
};

export const createTeam = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { power, fortress, faction, member_id, event_id } = req.body;
    const team = await conquestService.createTeam({
      power,
      fortress,
      faction,
      member_id,
      event_id,
    });
    res.status(201).json(team);
  } catch (error) {
    next(error);
  }
};
