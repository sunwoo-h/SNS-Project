import { Button } from '../ui/button';
import { Link } from 'react-router';
import type { Todo } from '@/types';
import { useUpdateTodoMutation } from '@/hooks/mutations/use-update-todo-mutation';
import { useDeleteTodoMutation } from '@/hooks/mutations/use-delete-todo-mutation';
import { useTodosDataById } from '@/hooks/queries/use-todo-data-by-id';

export default function TodoItem({ id }: { id: string }) {
  const { data: todo } = useTodosDataById(id, 'LIST'); // 개별 투두 데이터 불러오기(data를 todo라는 이름으로 바꿔서 저장)
  if (!todo) throw new Error('Todo Data Undefined'); // 없는 경우 예외처리
  const { content, isDone } = todo; // todo를 잘 불러왔다면 구조분해할당으로 변수명으로 받기

  const { mutate: deleteTodo, isPending: isDeleteTodoPending } =
    useDeleteTodoMutation();
  const { mutate: updateTodo } = useUpdateTodoMutation();

  const handleCheckboxClick = () => {
    updateTodo({ id, isDone: !isDone });
  };

  const handleDeleteClick = () => {
    deleteTodo(id);
  };
  return (
    <div className="flex items-center justify-between border p-2">
      <div className="flex gap-5">
        <input
          type={'checkbox'}
          checked={isDone}
          disabled={isDeleteTodoPending} // 중복요청 방지
          onClick={handleCheckboxClick}
        />
        <Link to={`/todolist/${id}`}>{content}</Link>
      </div>

      <Button variant={'destructive'} onClick={handleDeleteClick}>
        삭제
      </Button>
    </div>
  );
}
