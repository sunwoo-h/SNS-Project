import { fetchTodoById } from '@/api/fetch-todo-by-id';
import { QUERY_KEYS } from '@/lib/constants';
import { useQuery } from '@tanstack/react-query';

export function useTodosDataById(id: string, type: 'LIST' | 'DETAIL') {
  return useQuery({
    queryFn: () => fetchTodoById(id),
    queryKey: QUERY_KEYS.todo.detail(id),
    enabled: type === 'DETAIL', // enabled 설정해줌으로써 LIST에선 리패칭 금지!
  });
}
