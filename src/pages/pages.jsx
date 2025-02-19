import React from "react";
import NavbarLayout from "../layouts/NavbarLayout";
import SignUp from "./auth/SignUp";
import Profile from "./profile/Profile";
const Login =React.lazy(()=>import("./auth/Login"));
const SplashScreen =React.lazy(()=>import("./splash/SplashScreen"));
const Home = React.lazy(() => import("./home/Home"));
export default function useResponsiveLayoutSelector() {
  return {
    home: (
      <React.Suspense key={"home"}>
        <NavbarLayout>
          <Home />
        </NavbarLayout>
      </React.Suspense>
    ),
    login:(
      <React.Suspense key={"login"}>
        <Login/>
      </React.Suspense>
    ),
    signUp:(
      <React.Suspense key={"signUp"}>
        <SignUp/>
      </React.Suspense>
    ),
    splash:(
      <React.Suspense key={"splash"}>
        <SplashScreen/>
      </React.Suspense>
    ),
    profile:(
      <React.Suspense key={"profile"}>
        <NavbarLayout>
          <Profile/>
        </NavbarLayout>
      </React.Suspense>
    )
  };
}
