import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0, // 즉시 Stale
      gcTime: 5 * 60 * 1000, // 5분 후 삭제
      retry: 0, // 재시도 비활성화
      refetchOnMount: true, // 마운트 시 리페칭
      refetchOnWindowFocus: false, // 탭 복귀 시 리페칭 비활성화
      refetchOnReconnect: false, // 재연결 시 리페칭 비활성화
      refetchInterval: false, // 주기적 리페칭 비활성화
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools />
      <App />
    </QueryClientProvider>
  </BrowserRouter>,
);
