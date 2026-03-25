import { createTodo } from '@/api/create-todo';
import { QUERY_KEYS } from '@/lib/constants';
import type { Todo } from '@/types';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useCreateTodoMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodo,
    onMutate: () => {},
    onSettled: () => {},
    onSuccess: (newTodo) => {
      const queryKey = QUERY_KEYS.todo.list;
      queryClient.setQueryData<Todo[]>(queryKey, (prevTodos) => {
        if (!prevTodos) return [newTodo]; // todo가 하나도 없으면 newTodo 그대로 리턴
        return [...prevTodos, newTodo]; // 아니면 이전 todo들 나열해주고, newTodo추가
      });
    },
    onError: (error) => {
      window.alert(error.message);
    },
  });
}
