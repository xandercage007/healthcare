import React from "react";
import { useLocation, ScrollRestoration, Outlet } from "react-router-dom";

export default function PublicRoute() {
  const location = useLocation();

  return (
    <>
      <ScrollRestoration
        getKey={(location) => {
          return location.key;
        }}
      />
      <Outlet />
    </>
  );
}
