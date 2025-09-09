import { api } from './api';

export async function listNotes({ page = 0, size = 20 } = {}) {
  return api.get('/api/v1/notes', { params: { page, size } });
}

export async function createNote(text) {
  return api.post('/api/v1/notes', { text });
}

export async function deleteNote(id) {
  return api.del(`/api/v1/notes/${id}`);
}
