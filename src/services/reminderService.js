import { api } from './api';

export async function listReminders({ status = 'all', page = 0, size = 20 } = {}) {
  return api.get('/api/v1/reminders', { params: { status, page, size } });
}

export async function createReminder(text, atTimeIso) {
  return api.post('/api/v1/reminders', { text, atTime: atTimeIso });
}

export async function deleteReminder(id) {
  return api.del(`/api/v1/reminders/${id}`);
}
