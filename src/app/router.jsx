import { createBrowserRouter } from "react-router-dom";
import Login from "../features/auth/pages/login";
import Register from "../features/auth/pages/register";
import AuthLayout from "../shared/layouts/AuthLayout";
import Dashboard from "../features/quiz/pages/Dashboard";
import AppLayout from "../shared/layouts/AppLayout";
import RequireAuth from "./RequireAuth";
import Quiz from "../features/quiz/pages/Quiz";
import Result from "../features/quiz/pages/Result";
import ErrorPage from "../shared/components/ErrorPage";

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
    ],
  },

  {
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Dashboard />,
      },
    ],
  },

  {
    element: <RequireAuth />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: "/quiz", element: <Quiz /> },
          { path: "/result", element: <Result /> },
        ],
      },
    ],
  },
]);
