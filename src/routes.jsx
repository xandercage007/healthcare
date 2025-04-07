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
          path: "profile",
          element: layoutSelector.profile,
        },
        {
          path: "reports",
          element: layoutSelector.reports,
        },
        { path: "conditions", element: layoutSelector.conditions },
        {
          path: "menu",
          element: layoutSelector.menu,
        },
        {
          path: "information",
          element: layoutSelector.information,
        },
        {
          path: "consult",
          element: layoutSelector.consult,
        },
        {
          path: "heartConditions",
          element: layoutSelector.heartConditions,
        },
        {
          path: "lungConditions",
          element: layoutSelector.lungConditions,
        },
        {
          path: "pancreasConditions",
          element: layoutSelector.pancreasConditions,
        },
        {
          path: "bloodConditions",
          element: layoutSelector.bloodConditions,
        },
      ],
    },
    {
      path: "/splash",
      element: layoutSelector.splash,
    },
    {
      path: "/login",
      element: layoutSelector.login,
    },
    {
      path: "/signUp",
      element: layoutSelector.signUp,
    },
    {
      path: "*",
      element: <>404 not founding</>,
    },
  ]);
}
