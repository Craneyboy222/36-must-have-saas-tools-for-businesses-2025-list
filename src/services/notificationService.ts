import { Server } from 'socket.io';
import logger from '../utils/logger';

export class NotificationService {
  private io: Server;

  constructor(server: any) {
    this.io = new Server(server, {
      cors: {
        origin: '*',
        methods: ['GET', 'POST']
      }
    });
    this.io.on('connection', (socket) => {
      logger.info('New client connected');
      socket.on('disconnect', () => {
        logger.info('Client disconnected');
      });
    });
  }

  sendNotification(event: string, data: any) {
    this.io.emit(event, data);
    logger.info(`Notification sent: ${event} - ${JSON.stringify(data)}`);
  }
}
