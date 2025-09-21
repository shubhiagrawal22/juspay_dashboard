import React from 'react';
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Dashboard from './pages/Dashboard';
import Default from './pages/Default';

export default function App(){

    const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Dashboard />,
    },
    {
      path: "/default",
      element: <Default />,
    },
  ]);
  return (
    <RouterProvider router={appRouter} />
  )
}
