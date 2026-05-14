import { useSession } from '@/store/session';
import { Navigate, Outlet } from 'react-router';

export default function GuestOnlyLayout() {
  // 세션 불러옴
  const session = useSession();

  // 세션이 있으면(로그인 되어 있으면) 인덱스 페이지로 보내고, 뒤로가기(replace) 금지
  if (session) return <Navigate to={'/'} replace={true} />;

  return <Outlet />;
}
