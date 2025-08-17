import { AuditLog } from '../database/audit';

const logSecurityEvent = async (userId: number, event: string, details: string) => {
  const auditEntry = new AuditLog({ userId, event, details, timestamp: new Date() });
  await auditEntry.save();
};

export { logSecurityEvent };