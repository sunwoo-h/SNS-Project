import { createProfile, fetchProfile } from '@/api/profile';
import { QUERY_KEYS } from '@/lib/constants';
import { useSession } from '@/store/session';
import type { PostgrestError } from '@supabase/supabase-js';
import { useQuery } from '@tanstack/react-query';

export function useProfileData(userId?: string) {
  const session = useSession();
  const isMine = userId === session?.user.id; // ㄴ내 프로필 조회인지 확인하는 플래그

  // userId는 입력이 안 될수도 있으니 선택적 프로퍼티(?)로 타입 선언하기(예외 처리)
  return useQuery({
    queryKey: QUERY_KEYS.profile.byId(userId!), // userId에 느낌표(!) 단언문으로 null 값이 아닐 것이라고 단언!
    queryFn: async () => {
      // async로 비동기 함수 설정
      try {
        const profile = await fetchProfile(userId!); // profile이 있다면
        return profile; // 해당 profile 리턴
      } catch (error) {
        if (isMine && (error as PostgrestError).code === 'PGRST116') {
          // 프로필 정보가 없다는 예외라면
          return await createProfile(userId!);
        }
        throw error; // 그 외의 에러라면 걍 던지도록 설정
      }
    },
    enabled: !!userId, // userId가 없으면 아무 일도 일어나지 않도록 설정
  });
}
