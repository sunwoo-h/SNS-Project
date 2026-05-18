import { create } from 'zustand';
import { combine, devtools } from 'zustand/middleware';

const initialState = {
  isOpen: false,
};

const usePostEditorModalStore = create(
  devtools(
    combine(initialState, (set) => ({
      actions: {
        open: () => {
          set({ isOpen: true }); // 모달 여는 함수
        },
        close: () => {
          set({ isOpen: false }); // 모달 닫는 함수
        },
      },
    })),
    { name: 'postEditorModalStore' }, // 스토어 별칭
  ),
);

// 위 스토어를 다른 컴포넌트에서 편하게 활용하기 위한 커스텀 훅들

// 1. 모달 오픈 훅
export const useOpenPostEditorModal = () => {
  const open = usePostEditorModalStore((store) => store.actions.open);
  return open;
};

// 2. 스토어 값들 불러오는 훅
export const usePostEditorModal = () => {
  const {
    isOpen,
    actions: { open, close },
  } = usePostEditorModalStore();

  return {
    isOpen,
    open,
    close,
  };
};
