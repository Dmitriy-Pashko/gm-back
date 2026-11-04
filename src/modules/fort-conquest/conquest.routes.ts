import { Router } from 'express';
import {
  getFortresses,
  createTeam,
} from '@/modules/fort-conquest/conquest.controller';

const router = Router();

/**
 * @openapi
 * /api/conquest-teams:
 *   get:
 *     summary: Get all fort conquest teams
 *     tags:
 *       - Teams
 *     responses:
 *       200:
 *         description: List of teams in fortresses
 */
router.get('/', getFortresses);

/**
 * @openapi
 * /api/conquest-teams:
 *   post:
 *     summary: Create team entry
 *     tags:
 *       - Teams
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               member_id:
 *                 type: number
 *                 example: 1
 *               power:
 *                 type: number
 *                 example: 40.4
 *               fortress:
 *                 type: number
 *                 example: 1
 *               faction:
 *                 type: number
 *                 example: 1
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2026-05-16"
 *     responses:
 *       201:
 *         description: Member created
 */
router.post('/', createTeam);

export default router;
