import { Router } from 'express';

export function createSubmissionRoutes(controller) {
  const router = Router();
  router.post('/enquiries', controller.createEnquiry);
  router.post('/contact', controller.createContactMessage);
  return router;
}
