import useBotStore from "../store/botStore";

const ChatBubble = () => {
  const { toggleOpen } = useBotStore();
  return (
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
  );
};

export default ChatBubble;
