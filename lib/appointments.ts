export interface AppointmentData {
  name: string;
  phone: string;
  email: string;
  treatment: string;
  date: string;
  message: string;
}

/**
 * Placeholder submit handler.
 * TODO: Replace with a real API call (e.g. POST /api/appointments) once a
 * backend is connected. For now it only simulates a network request and
 * never persists or sends any data.
 */
export async function submitAppointment(
  data: AppointmentData
): Promise<{ ok: boolean }> {
  // Intentionally unused for now; the real API call will send `data`.
  void data;
  await new Promise((resolve) => setTimeout(resolve, 1200));
  return { ok: true };
}