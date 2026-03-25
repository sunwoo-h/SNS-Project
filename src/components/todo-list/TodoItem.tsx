import { Button } from '../ui/button';
import { Link } from 'react-router';
import type { Todo } from '@/types';
import { useUpdateTodoMutation } from '@/hooks/mutations/use-update-todo-mutation';
import { useDeleteTodoMutation } from '@/hooks/mutations/use-delete-todo-mutation';

export default function TodoItem({ id, content, isDone }: Todo) {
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
