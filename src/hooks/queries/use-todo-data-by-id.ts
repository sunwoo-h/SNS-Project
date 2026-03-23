import { fetchTodoById } from '@/api/fetch-todo-by-id';
import { useQuery } from '@tanstack/react-query';

export function useTodosDataById(id: number) {
  return useQuery({
    queryFn: () => fetchTodoById(id),
    queryKey: ['todos', id],

    // refetchOnMount: false,
    // refetchOnWindowFocus : false,
    // refetchOnReconnect: false,
    // refetchInterval: 1000, -> 1초마다 반복
  });
}
