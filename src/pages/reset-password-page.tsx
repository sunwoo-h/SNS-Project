import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useUpdatePassword } from '@/hooks/mutations/auth/use-update-password';
import { generateErrorMessage } from '@/lib/error';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  const { mutate: updatePassword, isPending: isUpdatePasswordPending } =
    useUpdatePassword({
      onSuccess: () => {
        toast.info('비밀번호가 성공적으로 변경되었습니다.', {
          position: 'top-center',
        });
        nav('/'); // 성공시 인덱스 페이지로 이동
      },
      onError: (error) => {
        const message = generateErrorMessage(error);
        toast.error(message, { position: 'top-center' });
        setPassword('');
      },
    });

  const handleUpdatePasswordClick = () => {
    if (password.trim() === '') return;
    updatePassword(password);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <div className="text-xl font-bold">비밀번호 재설정하기</div>
        <div className="text-muted-foreground">
          새로운 비밀번호를 입력하세요
        </div>
      </div>
      <Input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        className="py-6"
        placeholder="password"
      />
      <Button
        disabled={isUpdatePasswordPending}
        onClick={handleUpdatePasswordClick}
        className="w-full"
      >
        비밀번호 변경하기
      </Button>
    </div>
  );
}
