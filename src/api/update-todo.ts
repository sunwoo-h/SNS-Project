import { API_URL } from '@/lib/constants';
import type { Todo } from '@/types';

export async function updateTodo(todo: Partial<Todo> & { id: string }) {
  const response = await fetch(`${API_URL}/todos/${todo.id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(todo),
  });

  if (!response.ok) throw new Error('업데이트 실패');
  const data: Todo = await response.json(); // patch 메소드를 통해 데이터를 수정하는 요청의 응답값은 수정된 todo item 그 자체임. 그래서 data의 타입이 Todo!
  return data;
}
