export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const calculateTimeSpent = (entries: Array<{ timeSpent: number }>): number => {
  return entries.reduce((total, entry) => total + entry.timeSpent, 0);
};
