import React, { useRef, useEffect } from "react";
import useBotStore from "../store/botStore";
import ReactMarkdown from "react-markdown";

const ChatMessageUi = () => {
  const {
    isOpen,
    toggleOpen,
    messages,
    addMessage,
    getGeminiResponse,
    isMessageLoading,
  } = useBotStore();

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  return (
    <>
      {/* Chat Bubble Button */}
      <button
        onClick={toggleOpen}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          fontSize: "24px",
          cursor: "pointer",
          zIndex: 1000,
        }}
      >
        💬
      </button>

      {/* Chat Box */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "90px",
            right: "20px",
            width: "320px",
            height: "400px",
            backgroundColor: "white",
            border: "1px solid #ddd",
            borderRadius: "12px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            display: "flex",
            flexDirection: "column",
            zIndex: 1000,
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              backgroundColor: "#3b82f6",
              color: "white",
              padding: "12px",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            Gemini ChatBot
          </div>

          {/* Message area */}
          <div
            style={{
              flex: 1,
              padding: "10px",
              overflowY: "auto",
              fontSize: "14px",
            }}
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  marginBottom: "10px",
                  textAlign: msg.role === "user" ? "right" : "left",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    backgroundColor:
                      msg.role === "user" ? "#3b82f6" : "#f3f4f6",
                    color: msg.role === "user" ? "white" : "#111827",
                    padding: "0px 12px",
                    borderRadius: "12px",
                    maxWidth: "80%",
                  }}
                >
                  <ReactMarkdown>
                    {typeof msg.text === "string"
                      ? msg.text
                      : String(msg.text ?? "")}
                  </ReactMarkdown>
                </span>
              </div>
            ))}

            {isMessageLoading && (
              <div style={{ fontStyle: "italic", color: "#999" }}>
                Gemini is typing...
              </div>
            )}

            {/* Scroll anchor */}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.target as HTMLFormElement;
              const input = form.elements[0] as HTMLInputElement;
              const text = input.value.trim();
              if (text) {
                addMessage({ role: "user", text });
                getGeminiResponse(text);
                input.value = "";
              }
            }}
            style={{
              display: "flex",
              padding: "8px",
              borderTop: "1px solid #eee",
            }}
          >
            <input
              type="text"
              placeholder="Type a message"
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "14px",
                outline: "none",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              }}
            />
            <button
              type="submit"
              disabled={isMessageLoading}
              style={{
                marginLeft: "8px",
                padding: "8px 12px",
                backgroundColor: "#3b82f6",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatMessageUi;
