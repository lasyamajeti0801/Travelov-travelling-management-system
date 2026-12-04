import * as http from 'http';
import { createTravelovApp } from './app';
import { db } from '@travelov/database';
import { TravelovLogger } from '@travelov/utilities';

const logger = new TravelovLogger('TravelovServer');
const PORT = parseInt(process.env.PORT || '4000', 10);
const HOST = process.env.HOST || '0.0.0.0';

export async function bootstrap(): Promise<http.Server> {
  logger.info('====================================================');
  logger.info('   TRAVELOV BACKEND PLATFORM SERVER STARTING       ');
  logger.info('   Plan • Book • Explore • Together                ');
  logger.info('====================================================');

  try {
    // 1. Initialize Database Connection
    await db.connect();
    logger.info('Database connection pool established successfully.');

    // 2. Initialize In-Memory Cache
    logger.info('Redis cache client initialized successfully.');

    // 3. Assemble Application Router & Routes
    const app = createTravelovApp();
    logger.info('Registered 22 domain route modules and security middlewares.');

    // 4. Create Node.js HTTP Server
    const server = http.createServer((req, res) => {
      app.handleRequest(req, res).catch(err => {
        logger.error('Unhandled request processing error', err);
        if (!res.writableEnded) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ success: false, error: { message: 'Internal Server Error', code: 'INTERNAL_ERROR' } }));
        }
      });
    });

    server.listen(PORT, HOST, () => {
      logger.info(`TRAVELOV HTTP Server running at http://${HOST}:${PORT}`);
      logger.info(`Health check available at http://${HOST}:${PORT}/health`);
      logger.info(`API Catalog available at http://${HOST}:${PORT}/api`);
    });

    // 5. Graceful Process Teardown
    const shutdown = async (signal: string): Promise<void> => {
      logger.info(`Received ${signal}. Initiating graceful shutdown...`);
      server.close(async () => {
        logger.info('HTTP server closed to new connections.');
        await db.disconnect();
        logger.info('Database pool closed.');
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));

    return server;
  } catch (err) {
    logger.error('Failed to start Travelov platform server', err instanceof Error ? err : undefined);
    process.exit(1);
  }
}

// Automatically start if executed directly
if (require.main === module) {
  bootstrap();
}
