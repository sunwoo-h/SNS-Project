// src/hooks/queries/use-todos-data.ts

import { fetchTodos } from '@/api/fetch-todos';
import { useQuery } from '@tanstack/react-query';

export function useTodosData() {
  return useQuery({
    queryFn: fetchTodos,
    queryKey: ['todos'],
  });
}
