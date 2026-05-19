import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSignUp } from '@/hooks/mutations/auth/use-sign-up';
import { generateErrorMessage } from '@/lib/error';
import { useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'sonner';

export default function SignUpPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { mutate: signUp, isPending: isSignUpPending } = useSignUp({
    // mutate: signUp -> 헷갈리지 않게 별칭 지정해준겨
    onError: (error) => {
      const message = generateErrorMessage(error);
      toast.error(message, { position: 'top-center' });
    },
  });

  const handleSignUpClick = () => {
    // 유효성 검사
    if (email.trim() === '') return; // 공백을 제거한 값이 아무것도 없으면 함수 종료.(즉, 입력에 아무 값도 없으면 핸들러 실행x)
    if (password.trim() === '') return;

    signUp({
      email,
      password,
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="text-xl font-bold">회원가입</div>
      <div className="flex flex-col gap-2">
        <Input
          disabled={isSignUpPending}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="py-6"
          type="email"
          placeholder="example@abc.com"
        />
        <Input
          disabled={isSignUpPending}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="py-6"
          type="password"
          placeholder="passwword"
        />
      </div>
      <div>
        <Button
          disabled={isSignUpPending}
          onClick={handleSignUpClick}
          className="w-full"
        >
          회원가입
        </Button>
      </div>
      <div>
        <Link className="text-muted-foreground hover:underline" to={'/sign-in'}>
          이미 계정이 있다면? 로그인
        </Link>
      </div>
    </div>
  );
}
