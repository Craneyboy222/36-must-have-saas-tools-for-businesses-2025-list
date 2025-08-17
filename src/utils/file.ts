import fs from 'fs';
import path from 'path';

export const uploadFile = (file, uploadPath) => {
  const fileName = `${Date.now()}-${file.originalname}`;
  const filePath = path.join(uploadPath, fileName);
  fs.writeFileSync(filePath, file.buffer);
  return fileName;
};

export const deleteFile = (filePath) => {
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};