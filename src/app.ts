import express from 'express';
import cors from 'cors';
import routes from '@/routes';
import swaggerUi from 'swagger-ui-express';

import { swaggerSpec } from '@/config/swagger';
import { errorHandler } from '@/middleware/error.middleware';

const app = express();

app.use(cors());
app.use(express.json());

// swagger
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api', routes);

app.use(errorHandler);

export default app;
