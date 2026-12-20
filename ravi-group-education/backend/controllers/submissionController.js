import { validateContactMessage, validateEnquiry } from '../middleware/validateSubmission.js';

export function createSubmissionController(repository) {
  return {
    async createEnquiry(req, res, next) {
      try {
        const enquiry = validateEnquiry(req.body);
        const result = await repository.createEnquiry(enquiry);
        if (result.duplicate) {
          return res.status(409).json({ error: `An inquiry for this mobile number and course already exists (${result.leadId}).` });
        }
        return res.status(201).json({ message: 'Inquiry received.', leadId: result.leadId });
      } catch (error) {
        return next(error);
      }
    },
    async createContactMessage(req, res, next) {
      try {
        const message = validateContactMessage(req.body);
        const result = await repository.createContactMessage(message);
        return res.status(201).json({ message: 'Contact message received.', id: result.id });
      } catch (error) {
        return next(error);
      }
    },
  };
}
