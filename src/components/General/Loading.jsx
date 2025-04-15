import Backdrop from "@mui/material/Backdrop";
import { backDropAction } from "../../slices/slice.ts";
import {
  useAppDispatch,
  useAppSelector,
} from "../../slices/reduxTypedHooks.ts";
import Lottie from "react-lottie";
import animationData from "../../assets/loadingAnimation.json";
import logo from "../../assets/images/logo.png";
import { motion } from "framer-motion";

const defaultOptions = {
  loop: true,
  autoplay: true,
  animationData: animationData,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
};

const Loading = () => {
  const isOpenBackDrop = useAppSelector((state) => state.app.backdrop);
  const dispatch = useAppDispatch();

  return (
    <Backdrop
      sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
      open={isOpenBackDrop}
      onClick={() => {
        dispatch(backDropAction(false));
      }}
    >
      {/* <Lottie options={defaultOptions} height={104} width={104} />
       */}
      <motion.img
        initial={{ filter: "grayscale(1)" }}
        animate={{ filter: "grayscale(0)" }}
        transition={{ duration: 2 }}
        src={logo}
        width={104}
        height={104}
      />
    </Backdrop>
  );
};

export default Loading;
