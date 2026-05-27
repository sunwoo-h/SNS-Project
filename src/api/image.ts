import { BUCKET_NAME } from '@/lib/constants';
import { supabase } from '@/lib/supabase';

export async function uploadImage({
  file,
  filePath,
}: {
  file: File;
  filePath: string;
}) {
  const { data, error } = await supabase.storage
    .from(BUCKET_NAME) // 버킷명 uploads 바로 쓰지 않고, constant로 빼서 작성!
    .upload(filePath, file);

  if (error) throw error;
  const {
    data: { publicUrl },
  } = supabase.storage.from(BUCKET_NAME).getPublicUrl(data.path);

  return publicUrl;
}

// 특정 경로 아래에 있는 이미지 삭제 함수
export async function deleteImagesInPath(path: string) {
  //  1. 먼저 경로 아래 모든 파일 불러옴
  const { data: files, error: fetchFilesError } = await supabase.storage
    .from(BUCKET_NAME)
    .list(path);

  if (fetchFilesError) throw fetchFilesError;

  // 2. 위에서 불러온 파일을 삭제
  const { error: removeError } = await supabase.storage
    .from(BUCKET_NAME)
    .remove(files.map((file) => `${path}/${file.name}`));

  if (removeError) throw removeError;
}
