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
import { isAuthAction, setProfileInfoAction } from "../slices/authSlice";
import ReactGA from "react-ga4";
import { useGetUserInfoFetchMutation } from "../pages/profile/endpoints";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export default function ProtecedRoute() {
  const location = useLocation();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const nav = useNavigate();
  const [checkToken] = useCheckTokenMutation();
  const [getUser] = useGetUserInfoFetchMutation();
  const authorized = useSelector((state) => state.auth.authorized);
  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: location.pathname });
  }, [location]);
  useEffect(() => {
    getUser()
      .then((res) => {
        console.log(res);
        dispatch(setProfileInfoAction(res.data.data));
        if (!res.data.data.education) {
          // nav("/information", { replace: true });
          toast.warning(t("ToastMessage.CompleteProfile"), { delay: 2000 });
        } else {
          dispatch(setProfileInfoAction(res.data.data));
        }
      })
      .catch((res) => {
        nav("/information", { replace: true });
      });
  }, []);
  useEffect(() => {
    checkToken({ refresh: localStorage.getItem("refresh") })
      .then((res) => {
        if (res.data.status === 200) {
          dispatch(isAuthAction(true));
          localStorage.setItem("token", res.data.data.access);
          console.log(res.data);
        } else {
          dispatch(isAuthAction(false));
          localStorage.clear();
          if (!authorized) {
            nav("/login");
          }
        }
      })
      .catch((res) => {
        dispatch(isAuthAction(false));
        localStorage.clear();

        if (!authorized) {
          nav("/login");
        }
      });
  }, []);
  if (!authorized) return null;
  if (authorized)
    return (
      <>
        <ScrollRestoration
          getKey={(location) => {
            return location.key;
          }}
        />
        <div>
          <Outlet />
        </div>
      </>
    );
}
