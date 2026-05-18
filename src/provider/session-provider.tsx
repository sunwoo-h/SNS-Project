import GlobalLoader from '@/components/global-loader';
import { useProfileData } from '@/hooks/queries/use-profile-data';
import { supabase } from '@/lib/supabase';
import { useIsSessionLoaded, useSession, useSetSession } from '@/store/session';
import { useEffect, type ReactNode } from 'react';

export default function SessionProvider({ children }: { children: ReactNode }) {
  const setSession = useSetSession(); // 커스텀 훅 불러옴

  // 콘솔 찍기 위해 불러옴
  const session = useSession();
  const isSessionLoaded = useIsSessionLoaded();

  // 유저 프로필 조회
  // 사용자가 로그인 해서 세션 데이터 값이 null 값이 아니게 되면,
  // userId도 null값이 아니기 때문에 함수 호출됨!
  const { data: profile, isLoading: isProfileLoading } = useProfileData(
    session?.user.id,
  );

  useEffect(() => {
    supabase.auth.onAuthStateChange((event, session) => {
      setSession(session); // session 넘겨줌
    });
  }, []);

  // 콘솔 체크용
  useEffect(() => {
    console.log('현재 세션 상태:', { session, isSessionLoaded });
  }, [session, isSessionLoaded]); // 값이 바뀔 때마다 실행됨

  if (!isSessionLoaded) return <GlobalLoader />;
  if (isProfileLoading) return <GlobalLoader />;

  return children;
}
