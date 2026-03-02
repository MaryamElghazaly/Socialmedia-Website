import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { HeroUIProvider } from "@heroui/react";
import Feed from './pages/Feed';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import PostDetails from './pages/PostDetails';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import AuthLayout from './layouts/AuthLayout';
import MainLayout from './layouts/MainLayout';
import { ToastProvider } from "@heroui/toast";
import Settings from './pages/Settings';
import ProtectedRoutes from './ProtectedRoutes/ProtectedRoutes';
import ProtectedAuthRoutes from './ProtectedRoutes/ProtectedAuthRoutes';
import CounterContextProvider from '../src/contexts/counterContext';
import { AuthContextProvider } from './contexts/AuthContext';
import ThemeContextProvider from './contexts/ThemeContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';


export const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: '',
    element: <ProtectedAuthRoutes><AuthLayout /></ProtectedAuthRoutes>,
    children: [
      { index: true, element: <SignIn /> },
      { path: '/signin', element: <SignIn /> },
      { path: '/signup', element: <SignUp /> },
    ]
  },
  {
    path: '',
    element: <ProtectedRoutes><MainLayout /></ProtectedRoutes>,
    children: [
      { path: '/feed', element: <Feed /> },
      { path: '/postdetails/:postId', element: <PostDetails /> },
      { path: '/profile', element: <Profile /> },
      { path: '/settings', element: <Settings /> },
      { path: '*', element: <NotFound /> },
    ]
  }
])
function App() {

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools />
        <ThemeContextProvider>
          <AuthContextProvider>
            <CounterContextProvider>
              <HeroUIProvider>
                <ToastProvider />
                <RouterProvider router={router} />
              </HeroUIProvider>
            </CounterContextProvider>
          </AuthContextProvider>
        </ThemeContextProvider>
      </QueryClientProvider>

    </>
  )
}

export default App
