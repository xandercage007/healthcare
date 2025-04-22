import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Routes from "./routes";
import "./i18n";
import Loading from "./components/General/Loading";
import { ThemeProvider } from "@mui/material";
import { RouterProvider } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import useCreateMuiTheme from "./hooks/useCreateMuiTheme";
import { useSelector } from "react-redux";
import NurseCall from "./components/NurseCall/NurseCall";
import TrackPageView from "./components/GoogleTagManager/TrackPageView";
function App() {
  const dir = () => "rtl";
  const theme = useCreateMuiTheme();
  const router = Routes();

  return (
    <div dir={dir()} className="max-w-md mr-auto ml-auto">
      <ThemeProvider theme={theme}>
        <RouterProvider router={router} />
        <ToastContainer
          position={`${dir() === "rtl" ? "top-right" : "top-left"}`}
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          // rtl={dir() === 'ltr'}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
          style={{ zIndex: 99999999 }}
          // icon={({ type }) => (type === "success" ? <Tick /> : "")}
        />
        <Loading />
        <NurseCall />
      </ThemeProvider>
    </div>
  );
}

export default App;
