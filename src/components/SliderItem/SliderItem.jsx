import { Box } from "@mui/material";
import React from "react";
import bgDna from "../../assets/bg/bgDna.png";
import { motion } from "framer-motion";
export default function SliderItem() {
  return (
    <Box sx={{ position: "relative", width: "100%" }}>
      
      
      <motion.div
        // {...fadeInUp}
        transition={{ duration: 1 }}
        className="absolute bg-[#005EE9] rounded-full w-80 h-80 top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] shadow-[0px_0px_4px_rgba(0,0,0,.5)]"
      />
      <motion.div
        // {...fadeInUp}
        transition={{ duration: 1 }}
        className="absolute bg-[#005EE9] rounded-full w-52 h-52 top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] shadow-[0px_0px_2px_rgba(0,0,0,.5)] z-10"
      />

      <div className="w-full absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-40">
        <img
          className="transform -scale-x-100 object-cover"
          src={bgDna}
          alt="bg"
        />
      </div>
    </Box>
  );
}
