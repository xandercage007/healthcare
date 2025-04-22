import {
  Avatar,
  Box,
  Button,
  IconButton,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { BotIcon, SendIcon } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useCreateChatMutation } from "./endpoints";
import botProfile from "../../assets/images/logo.png";
import { ArrowBack } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import Lottie from "react-lottie";
import typingAnimation from "../../assets/animations/typing.json";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Markdown from "react-markdown";
import MarkdownTypewriter from "../../components/MarkDownTypeWriter/MarkDownTypeWriter";
import chatbot from "../../assets/images/chatbot.png";

import { t } from "i18next";
export default function Consult() {
  const [createChat, { isLoading }] = useCreateChatMutation();
  const nav = useNavigate();
  const messagesMock = [];
  const [messages, setMessages] = useState(messagesMock);
  const [textBot, setTextBot] = useState("");
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  useEffect(() => {
    createChat({ question: "سلام", topic_title: "سلام" }).then((res) =>
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: res.data.data.answer },
      ])
    );
  }, []);
  const handleSend = () => {
    if (!input.trim()) return;
    createChat({ question: input, topic_title: input }).then((res) =>
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: res.data.data.answer },
      ])
    );
    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    setInput("");
  };
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: typingAnimation,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  return (
    <Box
      sx={{
        width: "100%",
        height: "100dvh",
        mx: "auto",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        backgroundColor: "var(--bg-white)",
        overflowX: "hidden",
      }}
    >
      <Box
        sx={{
          p: 1,
          backgroundColor: "var(--primary-color)",
          color: "white",
          textAlign: "center",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          variant="h6"
          className="flex justify-center gap-2 items-center"
        >
          {t("Home.Consult")}
        </Typography>
        <IconButton
          onClick={(e) => nav("/")}
          sx={{ color: "var(--color-white)" }}
        >
          <ArrowBack />
        </IconButton>
      </Box>

      <Box
        sx={{
          flex: 1,
          height: 400,
          overflowY: "auto",
          overflowX: "hidden",
          backgroundColor: "var(--bg-white)",
          p: 2,
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        {messages.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box
              key={idx}
              sx={{
                display: "flex",
                alignItems: "flex-end",
                flexDirection: msg.sender === "user" ? "row-reverse" : "row",
                gap: 1,
              }}
            >
              <Avatar
                src={msg.sender !== "user" && chatbot}
                sx={{ outline: "1px solid rgba(0,0,0,.4)" }}
              >
                {msg.sender === "user" ? "U" : <BotIcon />}
              </Avatar>
              <Paper
                elevation={0}
                sx={{
                  boxShadow: "0 0 2px rgba(0,0,0,0.4)",
                  borderRadius:
                    msg.sender === "user"
                      ? "10px 10px 0px 10px"
                      : "10px 10px 10px 0",
                  p: 1,
                  backgroundColor:
                    msg.sender === "user" ? "#e3f2fd" : "#ffffff",
                  maxWidth: "70%",
                }}
              >
                {msg.sender === "bot" ? (
                  <MarkdownTypewriter text={msg.text} chatEndRef={chatEndRef} />
                ) : (
                  <Markdown>{msg.text}</Markdown>
                )}
              </Paper>
            </Box>
          </motion.div>
        ))}
        {isLoading && (
          <Box
            sx={{
              alignSelf: "flex-start",
            }}
          >
            <Lottie options={defaultOptions} width={130} height={50} />
          </Box>
        )}
        <div ref={chatEndRef} />
      </Box>

      <Box
        sx={{
          display: "flex",
          borderTop: "1px solid #ccc",
          p: 1,
          gap: 1,
          backgroundColor: "white",
        }}
      >
        <TextField
          className="[&>div]:rounded-[15px]"
          variant="outlined"
          placeholder="Write your message..."
          fullWidth
          size="small"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === "Enter") handleSend();
          }}
        />
        <IconButton color="primary" onClick={handleSend}>
          <SendIcon color="var(--primary-color)" />
        </IconButton>
      </Box>
    </Box>
  );
}
