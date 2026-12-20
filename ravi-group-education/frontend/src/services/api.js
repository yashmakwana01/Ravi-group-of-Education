const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

async function post(path, payload) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error('Unable to reach the admissions service. Please try again later.');
  }

  const result = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(result?.error || 'Your request could not be completed. Please review the details and try again.');
  }
  return result;
}

export const submitEnquiry = (payload) => post('/enquiries', payload);
export const submitContactMessage = (payload) => post('/contact', payload);
