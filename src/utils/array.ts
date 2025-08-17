export function uniqueArray(arr: any[]): any[] {
  try {
    return Array.from(new Set(arr));
  } catch (error) {
    console.error('Error creating unique array:', error);
    return arr;
  }
}

export function flattenArray(arr: any[]): any[] {
  try {
    return arr.reduce((flat, toFlatten) => flat.concat(Array.isArray(toFlatten) ? flattenArray(toFlatten) : toFlatten), []);
  } catch (error) {
    console.error('Error flattening array:', error);
    return arr;
  }
}
