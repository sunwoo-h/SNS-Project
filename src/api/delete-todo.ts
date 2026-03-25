// delete-todo.ts
import { API_URL } from '@/lib/constants';
import type { Todo } from '@/types';

export async function deleteTodo(id: string) {
  const response = await fetch(`${API_URL}/todos/${id}`, { method: 'DELETE' });

  if (!response.ok) throw new Error('삭제실패');
  const data: Todo = await response.json();
  return data;
}
