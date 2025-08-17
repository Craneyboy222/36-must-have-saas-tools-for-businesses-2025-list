import fs from 'fs';
import path from 'path';

export function saveFile(filePath: string, data: Buffer) {
  try {
    fs.writeFileSync(path.resolve(__dirname, filePath), data);
  } catch (error) {
    console.error('Error saving file:', error);
  }
}

export function readFile(filePath: string): Buffer | null {
  try {
    return fs.readFileSync(path.resolve(__dirname, filePath));
  } catch (error) {
    console.error('Error reading file:', error);
    return null;
  }
}
