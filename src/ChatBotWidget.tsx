import { useEffect } from "react";
import ChatBubble from "./components/ChatBubble";
import ChatMessageUi from "./components/ChatMessageUi";
import useBotStore from "./store/botStore";
import "./styles/style.css";

const ChatBotWidget = ({ GEMINI_API_KEY }: { GEMINI_API_KEY: string }) => {
  const { addMessage, addGeminiApiKey } = useBotStore();
  useEffect(() => {
    if (!GEMINI_API_KEY) {
      throw new Error("Missing GEMINI_API_KEY");
    }
    if (typeof GEMINI_API_KEY !== "string") {
      throw new Error("GEMINI_API_KEY must be a string");
    }
    addGeminiApiKey(GEMINI_API_KEY);
  }, [GEMINI_API_KEY]);
  useEffect(() => {
    addMessage({
      role: "bot",
      text: "Hey how can i help you",
    });
  }, [addMessage]);
  ``;
  return (
    <div>
      <ChatBubble />
      <ChatMessageUi />
    </div>
  );
};

export default ChatBotWidget;
