import ChatBotWidget from "../src/ChatBotWidget";

const App = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>React Gemini ChatBot Test</h1>
      <p>Try talking to the bot below:</p>
      <ChatBotWidget GEMINI_API_KEY="AIzaSyCP_PjnNpIfKBtUIlLjmWsKLD4vYBFtybY" />
    </div>
  );
};

export default App;
