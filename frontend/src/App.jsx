import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./components/Navbar";
import Subbar from "./components/Subbar";
import HomePage from "./pages/HomePage";
import AddNotePage from "./pages/AddNotePage";
import LoginPage from "./pages/LoginPage";
import UserPage from "./pages/UserPage";
import NotePage from "./pages/NotePage";
import RegisterPage from "./pages/RegisterPage";
import UpdateNotePage from "./pages/UpdateNotePage";
import { Layout, RequireAuth } from "./pages/Layout"
import ResetPasswordPage from "./pages/ResetPasswordPage";
import ForgetPasswordPage from "./pages/ForgetPasswordPage";


function App() {

  const router = createBrowserRouter(
    [
      // Public Routes - No authentication needed
      {
        path: "/",
        element: <Layout />,
        children: [
          {
            path: "/",
            element: <HomePage />,
          },
          // {
          //   path: "/:id",
          //   element: <SinglePage />,
          //   loader: singlePageLoader,
          // },
          {
            path: "/login",
            element: <LoginPage />,
          },
          {
            path: "/register",
            element: <RegisterPage />,
          },
          {
            path: "/forgetpassword",
            element: <ForgetPasswordPage />,
          },
          {
            path: "/resetpassword",
            element: <ResetPasswordPage />,
          },
        ],
      },

      // Protected Routes - Require authentication to access
      {
        path: "/",
        element: <RequireAuth />,
        children: [
          {
            path: "/user",
            element: <UserPage />,
            // loader: profilePageLoader
          },
          // {
          //   path: "/user/update",
          //   element: <UserUpdatePage />,
          // },
          {
            path: "/note",
            element: <NotePage />,
          },
          {
            path: "/addnote",
            element: <AddNotePage />,
          },
          {
            path: "/updatenote",
            element: <UpdateNotePage />,
          },

        ],
      },
    ],
    {
      future: {
        v7_partialHydration: true,
        v7_relativeSplatPath: true,
        v7_fetcherPersist: true,
        v7_normalizeFormMethod: true,
        v7_skipActionErrorRevalidation: true,
      }
    }
  );

  return (
    <>
      <RouterProvider
        router={router}
        future={{
          v7_startTransition: true,
        }}
      />
    </>
  )
}

export default App
