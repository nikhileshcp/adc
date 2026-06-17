const API_BASE_URL = 'http://192.168.1.251:8000';

export async function predictBrainHealth(payload) {
  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Prediction failed');
  }

  return response.json();
}