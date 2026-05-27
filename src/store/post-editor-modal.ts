import { create } from 'zustand';
import { combine, devtools } from 'zustand/middleware';

type CreateMode = {
  isOpen: true;
  type: 'CREATE';
};

type EditMode = {
  isOpen: true;
  type: 'EDIT';
  postId: number;
  content: string;
  imageUrls: string[] | null;
};

type OpenState = CreateMode | EditMode;

type CloseState = {
  isOpen: false;
};

type State = CloseState | OpenState;

const initialState = {
  isOpen: false,
} as State;

const usePostEditorModalStore = create(
  devtools(
    combine(initialState, (set) => ({
      actions: {
        openCreate: () => {
          // 모달 여는 함수: 게시글 추가 용도
          set({ isOpen: true, type: 'CREATE' });
        },

        openEdit: (param: Omit<EditMode, 'isOpen' | 'type'>) => {
          // 모달 여는 함수 : 게시글 수정 용도
          set({ isOpen: true, type: 'EDIT', ...param });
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

// 1. 모달 오픈 훅(게시글 작성)
export const useOpenCreatePostModal = () => {
  const openCreate = usePostEditorModalStore(
    (store) => store.actions.openCreate,
  );
  return openCreate;
};

// 2. 모달 오픈 훅(게시글 수정)
export const useOpenEditPostModal = () => {
  const openEdit = usePostEditorModalStore((store) => store.actions.openEdit);
  return openEdit;
};

// 3. 스토어 값들 불러오는 훅
export const usePostEditorModal = () => {
  const store = usePostEditorModalStore();
  return store as typeof store & State;
};
