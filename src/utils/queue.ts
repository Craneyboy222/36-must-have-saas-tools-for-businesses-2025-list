import { Queue } from 'bull';

const taskQueue = new Queue('task-queue', {
  redis: {
    host: 'localhost',
    port: 6379
  }
});

export function addToQueue(task: any) {
  try {
    taskQueue.add(task);
  } catch (error) {
    console.error('Error adding to queue:', error);
  }
}

export function processQueue() {
  taskQueue.process(async (job) => {
    try {
      // Process job
      console.log('Processing job:', job.data);
    } catch (error) {
      console.error('Error processing job:', error);
    }
  });
}
