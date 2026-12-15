import { lazy, Suspense } from 'react';
import { Spinner } from '@/components/common/spinner';
import { Route, Routes } from 'react-router-dom';
import HomePage from '@/pages/home-page';
import FeedPage from '@/pages/recipes/feed-page';
import CreateRecipePage from '@/pages/recipes/create-recipe-page';
import CreateRemixPage from '@/pages/recipes/create-remix-page';
import AvatarCustomizerPage from '@/pages/users/avatar-customizer-page';
import ProfilePage from '@/pages/users/profile-page';
import LoginPage from '@/pages/auth/log-in-page';
import SignUpPage from '@/pages/auth/sign-up-page';
import EmailVerificationPage from '@/pages/auth/email-verification-page';
import VerifyCodePage from '@/pages/auth/verify-code-page';
import VerifyResetCodePage from '@/pages/auth/verify-reset-code-page';
import ForgotPasswordPage from '@/pages/auth/forgot-password-page';
import NewPasswordPage from '@/pages/auth/new-password-page';
import Navbar from '@/components/layouts/navbar';

const RecipeDetailPage = lazy(() => import('@/pages/recipes/recipe-detail-page'));
const UserDashboardPage = lazy(() => import('@/pages/users/user-dashboard-page'));

export default function AppRouter() {
  return (
    <Suspense
      fallback={
        <Spinner />
      }
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/recipes" element={<FeedPage />} />
        <Route path="/recipes/:id" element={<RecipeDetailPage navbar={<Navbar needTimer />} />} />
        <Route path="/create" element={<CreateRecipePage />} />
        <Route path="/remix/:id" element={<CreateRemixPage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/verify/:token" element={<EmailVerificationPage />} />
        <Route path="/change-password" element={<ForgotPasswordPage />} />
        <Route path="/verify-reset-code" element={<VerifyResetCodePage />} />
        <Route path="/reset-password" element={<NewPasswordPage />} />
        <Route path="/verify-code" element={<VerifyCodePage />} />

        <Route path="/customize-avatar" element={<AvatarCustomizerPage />} />
        <Route path="/profile/:id" element={<ProfilePage />} />
        <Route path="/analytics" element={<UserDashboardPage />} />
      </Routes>
    </Suspense>
  );
}
