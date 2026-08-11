import { Router } from 'express';
import memberRoutes from '@/modules/members/member.routes';
import conquestRoutes from '@/modules/fort-conquest/conquest.routes';

const router = Router();

router.use('/members', memberRoutes);
router.use('/conquest-teams', conquestRoutes);

export default router;
