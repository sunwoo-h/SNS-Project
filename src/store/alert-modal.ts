import { create } from 'zustand';
import { combine, devtools } from 'zustand/middleware';

type OpenState = {
  // 모달이 열려있을 때
  isOpen: true;
  title: string;
  description: string;
  onPositive?: () => void;
  onNegative?: () => void;
};

type CloseState = {
  // 모달이 닫혀있을 때
  isOpen: false;
};

type State = CloseState | OpenState;

const initialState = {
  isOpen: false,
} as State;

const useAlertModalStore = create(
  devtools(
    combine(initialState, (set) => ({
      actions: {
        open: (params: Omit<OpenState, 'isOpen'>) => {
          // isOpen 프로퍼티는 필요 없기 떄문에 Omit으로 제거
          set({ ...params, isOpen: true });
        },
        close: () => {
          set({ isOpen: false });
        },
      },
    })),
    { name: 'AlertModalStore' },
  ),
);

// 1. open하는 커스텀 훅
export const useOpenAlertModal = () => {
  const open = useAlertModalStore((store) => store.actions.open);
  return open;
};

// 2. 스토어의 모든 데이터를 불러오는 커스텀 훅
export const useAlertModal = () => {
  const store = useAlertModalStore();
  return store as typeof store & State; // 타입 단언으로 타입 추론 오류 해결
};
