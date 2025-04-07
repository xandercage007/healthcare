import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { AnimatePresence,motion } from "framer-motion";
import { useCheckTokenMutation } from "../pages/auth/endpoints";
import { isAuthAction } from "../slices/authSlice";
export default function ProtecedRoute() {
  const location = useLocation();
  const dispatch = useDispatch();
  const nav = useNavigate();
  const [checkToken] = useCheckTokenMutation();
  const authorized = useSelector((state) => state.auth.authorized);
  useEffect(() => {
    checkToken({ refresh: localStorage.getItem("refresh") })
      .then((res) => {
        if (res.data.status === 200) {
          dispatch(isAuthAction(true));
          localStorage.setItem("token", res.data.data.access);
          console.log(res.data);
        } else {
          dispatch(isAuthAction(false));
          if (!authorized) {
            nav("/login");
          }
        }
      })
      .catch((res) => {
        dispatch(isAuthAction(false));
        if (!authorized) {
          nav("/login");
        }
      });
  }, [authorized]);
  if (!authorized) return null;
  if (authorized)
    return (
      // <AnimatePresence mode="sync">
      <>
        <ScrollRestoration
          getKey={(location) => {
            return location.key;
          }}
        />
        <div
        // key={location.pathname} // باعث میشه انیمیشن هنگام تغییر صفحه اجرا بشه
        // initial={{ opacity: 0, y: 20 }}
        // animate={{ opacity: 1, y: 0 }}
        // exit={{ opacity: 0, y: -20 }}
        // transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Outlet />
        </div>
      </>
      // </AnimatePresence>
    );
}
