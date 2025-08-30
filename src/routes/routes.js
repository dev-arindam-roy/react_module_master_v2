import { createBrowserRouter, Navigate } from 'react-router-dom';
import RoutePath from '../constants/routePaths.json';
import { ifAuthNotExist, ifAuthExist } from '../config/auth';
import { lazy } from 'react';

// Layouts
const AuthLayout = lazy(() => import('../layouts/auths/auth'));
const SiteLayout = lazy(() => import('../layouts/sites/site'));
const DashboardLayout = lazy(() => import('../layouts/dashboards/dashboard'));

// Auth Pages
const Login = lazy(() => import('../pages/auth/signins/login'));
const SignUp = lazy(() => import('../pages/auth/signups/signup'));
const ForgotPassword = lazy(() =>
  import('../pages/auth/forgot-passwords/forgotPassword')
);
const ResetPassword = lazy(() =>
  import('../pages/auth/reset-passwords/resetPassword')
);

// Landing Pages
const HomePage = lazy(() => import('../pages/landing/home'));
const ProductPage = lazy(() => import('../pages/landing/products'));
const AboutusPage = lazy(() => import('../pages/landing/aboutus'));
const ContactusPage = lazy(() => import('../pages/landing/contactus'));

// Error Pages
const NotFound = lazy(() => import('../pages/errors/notFound'));

// Dashboard Pages
const DashboardHomePage = lazy(() => import('../pages/dashboard/home'));
const DashboardUserProfilePage = lazy(() =>
  import('../pages/dashboard/userProfile')
);
const DashboardAddUserPage = lazy(() => import('../pages/dashboard/addUser'));
const UserlistPlaceholderPage = lazy(() =>
  import('../pages/dashboard/userlistPlaceholder')
);
const AllUsersPage = lazy(() => import('../pages/dashboard/allusers'));

//
const BSdashboardLayout = lazy(() => import('../pages/bspageone'));

const routes = createBrowserRouter([
  {
    path: RoutePath.ROOT,
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: RoutePath.ABOUT_US, element: <AboutusPage /> },
      { path: RoutePath.PRODUCTS, element: <ProductPage /> },
      { path: RoutePath.CONTACT_US, element: <ContactusPage /> },
    ],
  },
  {
    path: RoutePath.AUTH,
    element: <AuthLayout />,
    loader: ifAuthExist,
    children: [
      { index: true, element: <Navigate to='login' /> },
      { path: RoutePath.LOGIN, element: <Login /> },
      { path: RoutePath.SIGNUP, element: <SignUp /> },
      { path: RoutePath.FORGOT_PASSWORD, element: <ForgotPassword /> },
      { path: RoutePath.RESET_PASSWORD, element: <ResetPassword /> },
    ],
  },
  {
    path: RoutePath.DASHBOARD,
    element: <DashboardLayout />,
    loader: ifAuthNotExist,
    children: [
      { index: true, element: <Navigate to='home' /> },
      { path: RoutePath.DASHBOARD_HOME, element: <DashboardHomePage /> },
      { path: RoutePath.USER_PROFILE, element: <DashboardUserProfilePage /> },
      { path: RoutePath.ADD_NEW_USER, element: <DashboardAddUserPage /> },
      {
        path: RoutePath.USERLIST_PLACEHOLDER,
        element: <UserlistPlaceholderPage />,
      },
      { path: RoutePath.ALL_USERS, element: <AllUsersPage /> },
    ],
  },
  {
    path: '/bs1', element: <BSdashboardLayout />
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

export default routes;
