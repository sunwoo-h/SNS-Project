import Fallback from './fallback';
import Loader from './loader';
import PostItem from './post-item';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { useInfinitePostsData } from '@/hooks/queries/use-inifinite-posts-data';

export default function PostFeed() {
  const { data, error, isPending, fetchNextPage, isFetchingNextPage } =
    useInfinitePostsData();
  const { ref, inView } = useInView(); // ref: 레퍼런스 객체, inView: boolean 타입 값(ref 발견하면 true 됨)

  useEffect(() => {
    if (inView) {
      fetchNextPage();
    }
  }, [inView]);

  if (error) return <Fallback />;
  if (isPending) return <Loader />;

  return (
    <div className="flex flex-col gap-10">
      {data.pages.map((page) =>
        page.map((post) => <PostItem key={post.id} {...post} />),
      )}
      {isFetchingNextPage && <Loader />}
      <div ref={ref}></div>
    </div>
  );
}
