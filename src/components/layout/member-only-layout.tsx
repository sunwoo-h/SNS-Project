import { useSession } from '@/store/session';
import { Navigate, Outlet } from 'react-router';

export default function MemberOnlyLayout() {
  // 세션 불러옴
  const session = useSession();

  // 로그인 안 되어있으면 로그인 페이지로 이동, 뒤로가기(replace) 금자
  if (!session) return <Navigate to={'/sign-in'} replace={true} />;

  return <Outlet />;
}
