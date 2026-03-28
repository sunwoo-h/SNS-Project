import { updateTodo } from '@/api/update-todo';
import { QUERY_KEYS } from '@/lib/constants';
import type { Todo } from '@/types';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useUpdateTodoMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTodo,
    onMutate: async (updatedTodo) => {
      // 1. 진행 중인 개별 아이템 조회 요청 취소
      await queryClient.cancelQueries({
        queryKey: QUERY_KEYS.todo.detail(updatedTodo.id),
      });

      // 2. 원본 백업
      const prevTodo = queryClient.getQueryData<Todo>(
        QUERY_KEYS.todo.detail(updatedTodo.id),
      );

      // 3. 낙관적 업데이트 (개별 캐시 수정)
      queryClient.setQueryData<Todo>(
        QUERY_KEYS.todo.detail(updatedTodo.id),
        (prevTodo) => {
          if (!prevTodo) return;
          return { ...prevTodo, ...updatedTodo };
        },
      );

      // 4. 원본을 context로 전달
      return { prevTodo };
    },

    onError: (error, variable, context) => {
      // 실패 시 개별 캐시 원상복구
      if (context && context.prevTodo) {
        queryClient.setQueryData<Todo>(
          QUERY_KEYS.todo.detail(context.prevTodo.id),
          context.prevTodo,
        );
      }
    },

    onSettled: (updatedTodo) => {
      // 요청 종료 시 해당 아이템만 리페칭
      if (!updatedTodo) return;
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.todo.detail(updatedTodo.id),
      });
    },
  });
}
