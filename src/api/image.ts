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
