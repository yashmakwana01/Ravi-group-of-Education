import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactMessage, validateEnquiry } from '../middleware/validateSubmission.js';
import { createSubmissionRepository } from '../models/submissionRepository.js';

const validEnquiry = {
  name: '  Ravi Student ',
  mobile: '9876543210',
  email: 'STUDENT@example.com',
  city: 'Ahmedabad',
  mode: 'Online',
  institution: 'Online Partner University Slot 1',
  course: 'Online MBA',
  message: '',
  consent: true,
};

test('enquiry validation normalizes input and requires consent', () => {
  assert.deepEqual(validateEnquiry(validEnquiry), {
    ...validEnquiry,
    name: 'Ravi Student',
    email: 'student@example.com',
  });
  assert.throws(() => validateEnquiry({ ...validEnquiry, mobile: '1234', consent: false }), /mobile number, communication consent/);
});

test('contact message validation requires a valid email, message, and consent', () => {
  assert.deepEqual(validateContactMessage({
    name: ' Student ',
    email: 'STUDENT@example.com',
    phone: '',
    message: '  Please call me. ',
    consent: true,
  }), {
    name: 'Student',
    email: 'student@example.com',
    phone: '',
    message: 'Please call me.',
    consent: true,
  });
  assert.throws(() => validateContactMessage({ name: 'Student', email: 'invalid', message: '', consent: false }), /email address, message, communication consent/);
});

test('repository detects duplicate mobile and course submissions without blocking a different course', async () => {
  const repository = createSubmissionRepository();
  const enquiry = validateEnquiry(validEnquiry);
  const first = await repository.createEnquiry(enquiry);
  const duplicate = await repository.createEnquiry(enquiry);
  const differentCourse = await repository.createEnquiry({ ...enquiry, course: 'Online BBA' });

  assert.equal(first.duplicate, false);
  assert.match(first.leadId, /^RGE-\d{4}-[A-F0-9]{8}$/);
  assert.equal(duplicate.duplicate, true);
  assert.equal(duplicate.leadId, first.leadId);
  assert.equal(differentCourse.duplicate, false);
});
