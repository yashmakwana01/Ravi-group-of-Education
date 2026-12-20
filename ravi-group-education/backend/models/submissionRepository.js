import { randomUUID } from 'node:crypto';

export function createSubmissionRepository() {
  const enquiries = [];
  const contactMessages = [];

  return {
    async createEnquiry(input) {
      const duplicate = enquiries.find((item) =>
        item.mobile === input.mobile && item.course.toLocaleLowerCase() === input.course.toLocaleLowerCase()
      );
      if (duplicate) return { duplicate: true, leadId: duplicate.leadId };

      const leadId = `RGE-${new Date().getFullYear()}-${randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase()}`;
      enquiries.unshift({ ...input, leadId, createdAt: new Date().toISOString() });
      return { duplicate: false, leadId };
    },
    async createContactMessage(input) {
      const id = randomUUID();
      contactMessages.unshift({ ...input, id, createdAt: new Date().toISOString() });
      return { id };
    },
  };
}
