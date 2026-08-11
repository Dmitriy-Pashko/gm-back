import swaggerJSDoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Guild Members API v9',
      version: '1.0.0',
      description: 'Guild SMembers + Prisma API',
    },
    servers: [
      {
        url: 'http://localhost:5000',
      },
    ],
  },
  apis: ['src/modules/**/*.ts'], // looking for comments
});
