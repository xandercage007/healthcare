import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Routes from './routes'
import "./i18n";

import { ThemeProvider } from '@mui/material'
import { RouterProvider } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import useCreateMuiTheme from "./hooks/useCreateMuiTheme"
function App() {
  const dir = () => "ltr"
  const theme = useCreateMuiTheme()
  const router = Routes()
  return (
    <div dir={dir()}>
      <ThemeProvider theme={theme}>
          <RouterProvider router={router}/>
          <ToastContainer
              position={`${dir()==='rtl'?"top-right":"top-left"}`}
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              // rtl={dir() === 'ltr'}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="colored"
              // icon={({ type }) => (type === "success" ? <Tick /> : "")}
          />
          {/* <Loading />
          <LoginModal /> */}
      </ThemeProvider>
    </div>
  );
}

export default App
