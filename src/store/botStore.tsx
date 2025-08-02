import { create } from "zustand";
import generateResponse from "../lib/geminiClient";

interface Message {
  role: "user" | "bot";
  text: string;
}

interface BotStore {
  isOpen: boolean;
  GEMINI_API_KEY: string;
  isMessageLoading: boolean;
  toggleOpen: () => void;
  messages: Message[];
  addMessage: (message: Message) => void;
  clearMessages: () => void;
  addGeminiApiKey: (key: string) => void;
  getGeminiResponse: (prompt: string) => Promise<any>;
}

const useBotStore = create<BotStore>((set) => ({
  messages: [],
  isOpen: false,
  GEMINI_API_KEY: "",
  isMessageLoading: false,
  toggleOpen: () => set((state) => ({ isOpen: !state.isOpen })),
  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),
  clearMessages: () => set({ messages: [] }),
  addGeminiApiKey: (key) => set({ GEMINI_API_KEY: key }),
  getGeminiResponse: async (prompt) => {
    try {
      set({ isMessageLoading: true });
      const response = await generateResponse({
        prompt,
        GEMINI_API_KEY: useBotStore.getState().GEMINI_API_KEY,
        messages: useBotStore.getState().messages,
      });
      set((state) => ({
        messages: [
          ...state.messages,
          { role: "bot", text: response.text ?? "" },
        ],
      }));
      set({ isMessageLoading: false });
    } catch (error) {
      console.error("Error getting Gemini response:", error);
      set({ isMessageLoading: false });
    }
  },
}));

export default useBotStore;
