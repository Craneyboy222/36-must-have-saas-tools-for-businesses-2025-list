import AWS from 'aws-sdk';
import { logger } from '../utils/logger';

// File upload service with S3 support
export class FileService {
  private s3: AWS.S3;

  constructor() {
    AWS.config.update({
      accessKeyId: process.env.AWS_ACCESS_KEY,
      secretAccessKey: process.env.AWS_SECRET_KEY
    });
    this.s3 = new AWS.S3();
  }

  async uploadFile(file: Express.Multer.File) {
    const params = {
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: file.originalname,
      Body: file.buffer,
      ContentType: file.mimetype
    };
    try {
      const data = await this.s3.upload(params).promise();
      return data.Location;
    } catch (error) {
      logger.error('Error uploading file:', error);
      throw new Error('File service error');
    }
  }
}
