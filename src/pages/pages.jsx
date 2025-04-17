import React from "react";
import NavbarLayout from "../layouts/NavbarLayout";
const SignUp = React.lazy(() => import("./auth/SignUp"));
const Profile = React.lazy(() => import("./profile/Profile"));
const Reports = React.lazy(() => import("./reports/Reports"));
const Menu = React.lazy(() => import("./menu/Menu"));
const Conditions = React.lazy(() => import("./conditions/Conditions"));
const Login = React.lazy(() => import("./auth/Login"));
const SplashScreen = React.lazy(() => import("./splash/SplashScreen"));
const Home = React.lazy(() => import("./home/Home"));
const Information = React.lazy(() => import("./auth/Information"));
const Consult = React.lazy(() => import("./consult/Consult"));
const HeartConditions = React.lazy(() =>
  import("./conditions/HeartConditions")
);
const LungConditions = React.lazy(() => import("./conditions/LungConditions"));
const BloodConditions = React.lazy(() =>
  import("./conditions/BloodConditions")
);
const PancreasConditions = React.lazy(() =>
  import("./conditions/PancreasConditions")
);
export default function useResponsiveLayoutSelector() {
  return {
    home: (
      <React.Suspense key={"home"}>
        <NavbarLayout>
          <Home />
        </NavbarLayout>
      </React.Suspense>
    ),
    login: (
      <React.Suspense key={"login"}>
        <Login />
      </React.Suspense>
    ),
    signUp: (
      <React.Suspense key={"signUp"}>
        <SignUp />
      </React.Suspense>
    ),
    splash: (
      <React.Suspense key={"splash"}>
        <SplashScreen />
      </React.Suspense>
    ),
    profile: (
      <React.Suspense key={"profile"}>
        <NavbarLayout>
          <Profile />
        </NavbarLayout>
      </React.Suspense>
    ),
    messages: (
      <React.Suspense key={"messages"}>
        <NavbarLayout>
          <Reports />
        </NavbarLayout>
      </React.Suspense>
    ),
    menu: (
      <React.Suspense key={"menu"}>
        <NavbarLayout>
          <Menu />
        </NavbarLayout>
      </React.Suspense>
    ),
    conditions: (
      <React.Suspense key={"conditions"}>
        <NavbarLayout>
          <Conditions />
        </NavbarLayout>
      </React.Suspense>
    ),
    information: (
      <React.Suspense key={"information"}>
        <Information />
      </React.Suspense>
    ),
    consult: (
      <React.Suspense key={"consult"}>
        <Consult />
      </React.Suspense>
    ),
    heartConditions: (
      <React.Suspense key={"heartConditions"}>
        <NavbarLayout>
          <HeartConditions />
        </NavbarLayout>
      </React.Suspense>
    ),
    lungConditions: (
      <React.Suspense key={"lungConditions"}>
        <NavbarLayout>
          <LungConditions />
        </NavbarLayout>
      </React.Suspense>
    ),
    bloodConditions: (
      <React.Suspense key={"bloodConditions"}>
        <NavbarLayout>
          <BloodConditions />
        </NavbarLayout>
      </React.Suspense>
    ),
    pancreasConditions: (
      <React.Suspense key={"pancreasConditions"}>
        <NavbarLayout>
          <PancreasConditions />
        </NavbarLayout>
      </React.Suspense>
    ),
  };
}
