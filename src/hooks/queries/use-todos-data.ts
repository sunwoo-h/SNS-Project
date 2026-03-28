// src/hooks/queries/use-todos-data.ts

import { fetchTodos } from '@/api/fetch-todos';
import { QUERY_KEYS } from '@/lib/constants';
import type { Todo } from '@/types';
import { useQuery, useQueryClient } from '@tanstack/react-query';

export function useTodosData() {
  const queryClient = useQueryClient();

  return useQuery({
    queryFn: async () => {
      const todos = await fetchTodos();

      // 2. forEach 메소드로 각 투두 아이템을 개별 캐시로 저장(=평탄화)
      todos.forEach((todo) => {
        queryClient.setQueryData<Todo>(QUERY_KEYS.todo.detail(todo.id), todo);
      });

      // 1. 리스트 캐시에는 ID 배열만 반환(반환하는 값만 보관하기 때문)
      return todos.map((todo) => todo.id);
    },
    queryKey: QUERY_KEYS.todo.list,
  });
}
