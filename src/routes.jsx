import React from "react";
import { createBrowserRouter } from "react-router-dom";
import useResponsiveLayoutSelector from "./pages/pages";
import PublicRoute from "./layouts/PublicRoute";
import ProtecedRoute from "./layouts/ProtecedRoute";

export default function Routes() {
  const layoutSelector = useResponsiveLayoutSelector();
  return createBrowserRouter([
    {
      path: "/",
      element: <ProtecedRoute />,
      children: [
        {
          path: "",
          element: layoutSelector.home,
        },
        {
          path:"profile",
          element:layoutSelector.profile
        }
      ],
    },
    {
      path:"/splash",
      element:layoutSelector.splash
    },
    {
      path: "/login",
      element: layoutSelector.login,
    },
    {
      path:"/signUp",
      element:layoutSelector.signUp
    },
    {
      path: "*",
      element: <>404 not founding</>,
    },
  ]);
}
