import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { AnimatePresence,motion } from "framer-motion";
export default function ProtecedRoute() {
  const location = useLocation();
  const dispatch = useDispatch();
  const nav = useNavigate();
  
  const authorized = useSelector((state) => state.auth.authorized);
  useEffect(() => {
    if(!authorized){
      nav("/splash");
    }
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
