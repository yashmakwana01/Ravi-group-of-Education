const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobilePattern = /^\d{10}$/;
const modes = new Set(['Regular', 'Online', 'Distance']);

function isText(value, maxLength) {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= maxLength;
}

function invalid(fields) {
  const error = new Error(`Please provide valid ${fields.join(', ')}.`);
  error.statusCode = 400;
  throw error;
}

export function validateEnquiry(input) {
  const errors = [];
  if (!input || !isText(input.name, 100)) errors.push('name');
  if (!input || typeof input.mobile !== 'string' || !mobilePattern.test(input.mobile.trim())) errors.push('10-digit mobile number');
  if (!input || typeof input.email !== 'string' || input.email.length > 254 || !emailPattern.test(input.email.trim())) errors.push('email address');
  if (!input || !isText(input.city, 100)) errors.push('city');
  if (!input || !modes.has(input.mode)) errors.push('education mode');
  if (!input || !isText(input.institution, 200)) errors.push('institution');
  if (!input || !isText(input.course, 120)) errors.push('course');
  if (input && input.message !== undefined && (typeof input.message !== 'string' || input.message.length > 2000)) errors.push('message');
  if (!input || input.consent !== true) errors.push('communication consent');
  if (errors.length) invalid(errors);

  return {
    name: input.name.trim(),
    mobile: input.mobile.trim(),
    email: input.email.trim().toLowerCase(),
    city: input.city.trim(),
    mode: input.mode,
    institution: input.institution.trim(),
    course: input.course.trim(),
    message: (input.message || '').trim(),
    consent: true,
  };
}

export function validateContactMessage(input) {
  const errors = [];
  if (!input || !isText(input.name, 100)) errors.push('name');
  if (!input || typeof input.email !== 'string' || input.email.length > 254 || !emailPattern.test(input.email.trim())) errors.push('email address');
  if (input && input.phone !== undefined && (typeof input.phone !== 'string' || input.phone.length > 20)) errors.push('phone number');
  if (!input || !isText(input.message, 2000)) errors.push('message');
  if (!input || input.consent !== true) errors.push('communication consent');
  if (errors.length) invalid(errors);

  return {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: (input.phone || '').trim(),
    message: input.message.trim(),
    consent: true,
  };
}
