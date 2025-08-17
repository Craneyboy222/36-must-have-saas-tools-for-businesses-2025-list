/* Image utilities */

export async function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(new Error(`Failed to load image at ${url}`));
    img.src = url;
  });
}

export function getImageDimensions(img: HTMLImageElement): { width: number, height: number } {
  return { width: img.width, height: img.height };
}