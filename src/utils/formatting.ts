export function formatToTitleCase(str: string): string {
  try {
    return str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
  } catch (error) {
    console.error('Error formatting to title case:', error);
    return str;
  }
}

export function formatNumber(number: number, decimals: number = 2): string {
  try {
    return number.toFixed(decimals);
  } catch (error) {
    console.error('Error formatting number:', error);
    return number.toString();
  }
}
