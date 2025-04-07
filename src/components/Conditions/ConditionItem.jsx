import { Box, Typography } from "@mui/material";
import React from "react";

export default function ConditionItem({ image = "", data = [] }) {
  return (
    <div className="flex flex-col gap-2 items-center mt-4">
      <Box className="bg-[var(--bg-gray)] rounded-[45px] w-full h-80 flex justify-center items-center overflow-hidden">
        <img src={image} className="object-cover w-full h-full" />
      </Box>
    </div>
  );
}
