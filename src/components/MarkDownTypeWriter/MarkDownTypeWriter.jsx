import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
const MarkdownTypewriter = ({ text = "", speed = 50, chatEndRef }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [displayedText]);
  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[index]);
        setIndex(index + 1);
      }, speed);

      return () => clearTimeout(timeout);
    }
  }, [index, text, speed]);

  return (
    <div style={{ fontSize: "1rem", lineHeight: "1.6" }}>
      <ReactMarkdown>{displayedText}</ReactMarkdown>
    </div>
  );
};
export default MarkdownTypewriter;
