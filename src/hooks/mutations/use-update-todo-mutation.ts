import { updateTodo } from '@/api/update-todo';
import { QUERY_KEYS } from '@/lib/constants';
import type { Todo } from '@/types';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useUpdateTodoMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTodo,
    onMutate: async (updatedTodo) => {
      // 진행 중인 조회 요청 취소 (가장 먼저 실행)
      await queryClient.cancelQueries({
        queryKey: QUERY_KEYS.todo.list,
      });

      // 원본 백업
      const prevTodos = queryClient.getQueryData<Todo[]>(QUERY_KEYS.todo.list);

      // 낙관적 업데이트
      queryClient.setQueryData<Todo[]>(QUERY_KEYS.todo.list, (prevTodos) => {
        if (!prevTodos) return []; // 수정할 게 없으면 빈 배열 반환
        return prevTodos.map((prevTodo) =>
          prevTodo.id === updatedTodo.id
            ? { ...prevTodo, ...updatedTodo }
            : prevTodo,
        );
      });

      // 원본을 context로 전달
      return { prevTodos };
    },

    onError: (error, variable, context) => {
      // context로 원본 데이터를 받아 캐시 원상복구
      if (context && context.prevTodos) {
        // context가 존재하고, context에 prevTodos도 존재한다면!
        queryClient.setQueryData<Todo[]>( // 캐시데이터 원상복구시키는 코드
          QUERY_KEYS.todo.list,
          context.prevTodos,
        );
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.todo.list,
      });
    },
  });
}
