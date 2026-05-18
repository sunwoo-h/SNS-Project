import { supabase } from '@/lib/supabase';
import { getRandomNickname } from '@/lib/utils';

export async function fetchProfile(userId: string) {
  const { data, error } = await supabase
    .from('profile') // from: 어떤 테이블로부터 데이터를 불러올지
    .select('*') // select: 어떤 컬럼들을 불러올지(*는 모든 컬럼을 의미!)
    .eq('id', userId) // eq: id컬럼의 값이 userId와 동일 한 데이터만 의미
    .single(); // single 위 조건과 일치하는 단 하나의 데이터만 불러오도록!

  if (error) throw error;
  return data;
}

export async function createProfile(userId: string) {
  const { data, error } = await supabase
    .from('profile')
    .insert({
      id: userId,
      nickname: getRandomNickname(),
    })
    .select() // 생성된 프로필 반환
    .single(); // 하나만 반환

  if (error) throw error;
  return data;
}
