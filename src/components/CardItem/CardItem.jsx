import { ArrowOutwardOutlined } from "@mui/icons-material";
import { Box, Button, Typography } from "@mui/material";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
export default function CardItem({ image, title, data, urlTo }) {
  const [showArrow, setShowArrow] = useState(false);
  const nav = useNavigate();
  return (
    <Box
      onClick={(e) => {
        setShowArrow(true);
        urlTo !== "bloodConditions" &&
          nav(`/${urlTo}`, { state: { image, title, data } });
      }}
      className="bg-[--background-page] w-full max-w-40 h-40 rounded-[1.5rem] relative overflow-hidden flex justify-center items-center"
    >
      <img
        src={image}
        className="max-w-40 h-40 grayscale hover:grayscale-0 transition hover:transition hover:duration-200 object-cover"
      />
      <motion.div
        initial={{ y: 100, x: 0 }}
        animate={{ y: showArrow ? 0 : 100 }}
        className="flex justify-between overflow-hidden items-center absolute bottom-1 w-[95%] rounded-3xl h-12 bg-transparent backdrop-blur-sm border-2 border-solid border-white"
      >
        <Typography pl={1} textAlign={"center"}>
          {title}
        </Typography>
        <Button
          onClick={(e) => {
            e.stopPropagation();

            setShowArrow(false);
            urlTo !== "bloodConditions" &&
              nav(`/${urlTo}`, { state: { image, title, data } });
          }}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "var(--primary-color)",
            borderRadius: "100%",
            width: "2.8rem",
            height: "2.8rem",
          }}
        >
          <ArrowOutwardOutlined
            sx={{ color: "var(--color-white)" }}
            fontSize="medium"
          />
        </Button>
      </motion.div>
    </Box>
  );
}
