import { useEffect } from "react";
import { useAppDispatch } from "./reduxTypedHooks";
import { backDropAction } from "./slice";

const FallbackLoading = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(backDropAction(true));

    return () => {
      dispatch(backDropAction(false));
    };
  }, []);

  return null;
};

export default FallbackLoading;
