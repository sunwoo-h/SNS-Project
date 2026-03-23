import './App.css';
import { Route, Routes, Outlet } from 'react-router';
import SignInPage from './pages/SignInPage';
import IndexPage from './pages/IndexPage';
import SignUpPage from './pages/SignUpPage';
import CounterPage from './pages/CounterPage';
import TodoListPage from './pages/TodoListPage';
import TodoDetailPage from './pages/TodoDetailPage';

function AuthLayout() {
  return (
    <div>
      <header>Auth</header>
      <Outlet />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<IndexPage />} />
      <Route path="/counter" element={<CounterPage />} />
      <Route path="/todolist" element={<TodoListPage />} />
      <Route path="/todolist/:id" element={<TodoDetailPage />} />

      <Route element={<AuthLayout />}>
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/sign-up" element={<SignUpPage />} />
      </Route>
    </Routes>
  );
}

export default App;
