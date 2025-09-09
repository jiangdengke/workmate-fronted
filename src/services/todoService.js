import { api } from './api';

export async function listTodos({ done, page = 0, size = 20 } = {}) {
  return api.get('/api/v1/todos', { params: { done, page, size } });
}

export async function createTodo(title) {
  return api.post('/api/v1/todos', { title });
}

export async function setTodoDone(id, done) {
  return api.patch(`/api/v1/todos/${id}/done`, { done });
}

export async function deleteTodo(id) {
  return api.del(`/api/v1/todos/${id}`);
}

