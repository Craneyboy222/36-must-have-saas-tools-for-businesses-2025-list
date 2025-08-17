interface AuditLog {
  userId: number;
  event: string;
  details: string;
  timestamp: Date;
}

export { AuditLog };