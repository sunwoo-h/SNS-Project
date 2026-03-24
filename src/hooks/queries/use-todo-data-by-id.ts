import { fetchTodoById } from '@/api/fetch-todo-by-id';
import { QUERY_KEYS } from '@/lib/constants';
import { useQuery } from '@tanstack/react-query';

export function useTodosDataById(id: string) {
  return useQuery({
    queryFn: () => fetchTodoById(id),
    queryKey: QUERY_KEYS.todo.detail(id),

    // refetchOnMount: false,
    // refetchOnWindowFocus : false,
    // refetchOnReconnect: false,
    // refetchInterval: 1000, -> 1초마다 반복
  });
}
