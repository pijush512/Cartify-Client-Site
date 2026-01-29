import React from 'react'
import { createBrowserRouter } from 'react-router';
import HomeLayout from '../Layout/HomeLayout/HomeLayout';
import Home from '../Pages/Home';
import AuthLayout from '../Layout/AuthLayout/AuthLayout';
import Login from '../Pages/Login';
import Register from '../Pages/Register';

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children:[
      {
        index: true,
        element: <Home></Home>
      }
    ]
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children:[
      {
        path: "/auth/login",
        element: <Login></Login>
      },
      {
        path: "/auth/register",
        element: <Register></Register>
      },
    ]
  },
  {
    path: "/dashboard",
    element: <div>Dashboard Layout</div>,
  },
  {
    path: "/*",
    element: <div>Error</div>,
  },

]);

export default router
