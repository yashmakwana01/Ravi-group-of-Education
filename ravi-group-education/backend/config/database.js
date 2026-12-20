import { createSubmissionRepository } from '../models/submissionRepository.js';

export function connectDatabase() {
  const provider = process.env.DATABASE_PROVIDER || 'memory';
  if (provider !== 'memory') {
    throw new Error(`Unsupported DATABASE_PROVIDER "${provider}". Add a database adapter before selecting it.`);
  }
  return createSubmissionRepository();
}
