import { Router } from 'express';
import { getMembers, createMember } from '@/modules/members/member.controller';

const router = Router();

/**
 * @openapi
 * /api/members:
 *   get:
 *     summary: Get all members
 *     tags:
 *       - Members
 *     responses:
 *       200:
 *         description: List of members
 */
router.get('/', getMembers);

/**
 * @openapi
 * /api/members:
 *   post:
 *     summary: Create member
 *     tags:
 *       - Members
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Dima
 *     responses:
 *       201:
 *         description: Member created
 */
router.post('/', createMember);

export default router;
