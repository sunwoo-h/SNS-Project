import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRequestPasswordResetEmail } from '@/hooks/mutations/auth/use-request-password-reset-email';
import { generateErrorMessage } from '@/lib/error';
import { useState } from 'react';
import { toast } from 'sonner';

export default function ForgetPasswordPage() {
  const [email, setEmail] = useState('');

  const {
    mutate: requestPasswordResetEmail,
    isPending: isRequestPasswordResetEmailPending,
  } = useRequestPasswordResetEmail({
    onSuccess: () => {
      toast.info('인증 메일이 잘 발송되었습니다.', {
        position: 'top-center',
      });
      setEmail(''); // 호출하고 입력칸 초기화해서 여러번 클릭했을 때 여러 요청 가지 않도록 디테일 처리
    },
    onError: (error) => {
      const message = generateErrorMessage(error); // 에러 메세지 한국어 변환 함수 사용
      toast.error(message, {
        position: 'top-center',
      });
      setEmail(''); // 호출하고 입력칸 초기화해서 여러번 클릭했을 때 여러 요청 가지 않도록 디테일 처리
    },
  });

  const handleSendEmailClick = () => {
    if (email.trim() === '') return; // 예외처리: 빈 값이면 암것도 안 함
    requestPasswordResetEmail(email);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <div className="text-xl font-bold">비밀번호를 잊으셨나요?</div>
        <div className="text-muted-foreground">
          이메일로 비밀번호를 재설정 할 수 있는 인증 링크를 보내드립니다.
        </div>
      </div>
      <Input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="py-6"
        placeholder="example@abc.com"
      />
      <Button
        disabled={isRequestPasswordResetEmailPending}
        onClick={handleSendEmailClick}
        className="w-full"
      >
        인증 메일 요청하기
      </Button>
    </div>
  );
}
