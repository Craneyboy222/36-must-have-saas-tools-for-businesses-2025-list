export function capitalize(str: string): string {
  try {
    return str.charAt(0).toUpperCase() + str.slice(1);
  } catch (error) {
    console.error('Error capitalizing string:', error);
    return str;
  }
}

export function truncate(str: string, length: number): string {
  try {
    return str.length > length ? str.substring(0, length - 3) + '...' : str;
  } catch (error) {
    console.error('Error truncating string:', error);
    return str;
  }
}
