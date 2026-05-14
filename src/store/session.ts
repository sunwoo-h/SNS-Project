import type { Session } from '@supabase/supabase-js';
import { create } from 'zustand';
import { combine, devtools } from 'zustand/middleware';

type State = {
  // State의 정확한 타입 정의 해줘야 함. 이거 없이 initialState만 정의하면, session 값 null이라서 null타입으로 유추해버림.
  isLoaded: boolean;
  session: Session | null; // session은 Session 타입 혹은 null
};

const initialState = {
  isLoaded: false,
  session: null, // 초기 상태엔 session 정보가 없음
} as State; // 타입 단언문 사용

const useSessionStore = create(
  devtools(
    combine(initialState, (set) => ({
      actions: {
        setSession: (session: Session | null) => {
          // Session | null 타입인 session을 인자로 전달(로그아웃 해서 세션이 없어질 수도 있으므로 null까지 붙여줘야 함)
          set({ session, isLoaded: true }); // set함수로 session과 isLoaded 업데이터
        },
      },
    })),
    {
      name: 'sessionStore', // devtools의 두 번째 인자로 객체를 전달해서 store 이름 설정
    },
  ),
);

// 커스텀 훅(산탄총 수술 방지용)
// 1. 다양한 컴포넌트에서 state인 session을 꺼내 쓰기 위한 커스텀 훅
export const useSession = () => {
  const session = useSessionStore((store) => store.session);
  return session;
};

// 2. 다양한 컴포넌트에서 state인 isLoaded를 꺼내 쓰기 위한 커스텀 훅
export const useIsSessionLoaded = () => {
  const isSessionLoaded = useSessionStore((store) => store.isLoaded);
  return isSessionLoaded;
};

// 3. 다양한 컴포넌트에서 action 함수인 setSession을 꺼내 쓰기 위한 커스텀 훅
export const useSetSession = () => {
  const setSession = useSessionStore((store) => store.actions.setSession);
  return setSession;
};
