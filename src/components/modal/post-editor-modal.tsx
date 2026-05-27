import { ImageIcon, XIcon } from 'lucide-react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogTitle } from '../ui/dialog';
import { usePostEditorModal } from '@/store/post-editor-modal';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { useCreatePost } from '@/hooks/mutations/post/use-create-post';
import { toast } from 'sonner';
import { Carousel, CarouselContent, CarouselItem } from '../ui/carousel';
import { useSession } from '@/store/session';
import { useOpenAlertModal } from '@/store/alert-modal';
import { useUpdatePost } from '@/hooks/mutations/post/use-update-post';

type Image = {
  file: File;
  previewUrl: string;
};

export default function PostEditorModal() {
  const session = useSession();
  const postEditorModal = usePostEditorModal();
  const openAlertModal = useOpenAlertModal();

  // 포스트 생성 mutation
  const { mutate: createPost, isPending: isCreatePostPending } = useCreatePost({
    onSuccess: () => {
      postEditorModal.actions.close();
    },
    onError: (error) => {
      toast.error('포스트 생성에 실패했습니다.', {
        position: 'top-center',
      });
    },
  });

  // 포스트 수정 mutation
  const { mutate: updatePost, isPending: isUpdatePostPending } = useUpdatePost({
    onSuccess: () => {
      postEditorModal.actions.close();
    },
    onError: (error) => {
      toast.error('포스트 수정에 실패했습니다', { position: 'top-center' });
    },
  });

  const [content, setContent] = useState('');
  const [images, setImages] = useState<Image[]>([]);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCloseModal = () => {
    if (content !== '' || images.length !== 0) {
      openAlertModal({
        title: '게시글 작성이 마무리 되지 않았습니다',
        description: '이 화면에서 나가면 작성중인 내용이 사라집니다.',
        onPositive: () => {
          postEditorModal.actions.close();
        },
      });

      return;
    }
    postEditorModal.actions.close();
  };

  const handleSelectImages = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      // 추가된 파일들이 있다면
      const files = Array.from(e.target.files);

      files.forEach((file) => {
        setImages((prev) => [
          ...prev,
          { file, previewUrl: URL.createObjectURL(file) },
        ]);
      });
    }

    e.target.value = '';
  };

  // 기능 1: 텍스트 개행 될때 textarea 길이 늘리기
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + 'px';
    }
  });

  // 기능 2: 모달 열었을 때 textarea에 focus!
  useEffect(() => {
    if (!postEditorModal.isOpen) {
      images.forEach((image) => {
        URL.revokeObjectURL(image.previewUrl); // 이미지 미리보기 메모리에서 삭제
      });
      return;
    }
    textareaRef.current?.focus();

    // post 작성인 경우
    if (postEditorModal.type === 'CREATE') {
      setContent('');
      setImages([]);
    } else {
      // post 수정인 경우
      setContent(postEditorModal.content);
      setImages([]);
    }
  }, [postEditorModal.isOpen]);

  // 저장 버튼 클릭 핸들러
  const handleSavePostClick = () => {
    if (content.trim() === '') return;
    if (!postEditorModal.isOpen) return;

    // 생성인 경우
    if (postEditorModal.type === 'CREATE') {
      createPost({
        content,
        images: images.map((image) => image.file),
        userId: session!.user.id,
      });
    } else {
      // 수정인 경우
      if (content === postEditorModal.content) return; // 수정없는 경우는 걍 리턴
      updatePost({
        id: postEditorModal.postId,
        content: content,
      });
    }
  };

  // 삭제 버튼 클릭 핸들러
  const handleDeleteImage = (image: Image) => {
    setImages((prevImages) =>
      prevImages.filter((item) => item.previewUrl !== image.previewUrl),
    );

    URL.revokeObjectURL(image.previewUrl); // 이미지 미리보기 메모리에서 삭제
  };

  // 포스트가 생성 혹은 수정중일 때 모두 true가 되는 범용 isPending
  const isPending = isCreatePostPending || isUpdatePostPending;

  return (
    <Dialog open={postEditorModal.isOpen} onOpenChange={handleCloseModal}>
      <DialogContent className="max-h-[90vh]">
        <DialogTitle>포스트 작성</DialogTitle>
        <textarea
          disabled={isPending}
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="max-h-125 min-h-25 focus:outline-none"
          placeholder="무슨 일이 있었나요?"
        />
        <input
          onChange={handleSelectImages}
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
        />

        {postEditorModal.isOpen && postEditorModal.type === 'EDIT' && (
          <Carousel>
            <CarouselContent>
              {postEditorModal.imageUrls?.map((url) => (
                <CarouselItem className="basis-2/5" key={url}>
                  <div className="relative">
                    <img
                      src={url}
                      className="h-full w-full rounded-sm object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        )}

        {images.length > 0 && (
          <Carousel>
            <CarouselContent>
              {images.map((image) => (
                <CarouselItem className="basis-2/5" key={image.previewUrl}>
                  <div className="relative">
                    <img
                      src={image.previewUrl}
                      className="h-full w-full rounded-sm object-cover"
                    />
                    <div
                      onClick={() => {
                        handleDeleteImage(image);
                      }}
                      className="absolute top-0 right-0 m-1 cursor-pointer rounded-full bg-black/30 p-1"
                    >
                      <XIcon className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        )}

        {/* CREATE 타입일 때만 이미지 추가 버튼 렌더링 */}
        {postEditorModal.isOpen && postEditorModal.type === 'CREATE' && (
          <Button
            onClick={() => {
              fileInputRef.current?.click();
            }}
            disabled={isPending}
            variant={'outline'}
            className="cursor-pointer"
          >
            <ImageIcon />
            이미지 추가
          </Button>
        )}

        <Button
          disabled={isPending}
          onClick={handleSavePostClick}
          className="cursor-pointer"
        >
          저장
        </Button>
      </DialogContent>
    </Dialog>
  );
}
