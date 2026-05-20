import { fetchPosts } from '@/api/post';
import { QUERY_KEYS } from '@/lib/constants';
import { useInfiniteQuery } from '@tanstack/react-query';

const PAGE_SIZE = 5; // 페이지 사이즈 설정

export function useInfinitePostsData() {
  return useInfiniteQuery({
    queryKey: QUERY_KEYS.post.list,
    queryFn: async ({ pageParam }) => {
      const from = pageParam * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;

      const posts = await fetchPosts({ from, to });
      return posts;
    },

    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length < PAGE_SIZE) return undefined; // 마지막 페이지에 도달했을 때
      return allPages.length;
    },
  });
}
