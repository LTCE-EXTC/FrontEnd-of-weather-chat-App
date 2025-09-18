


import { useState } from "react";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const newMessage = {
      role: "user",
      content: text,
      time: new Date().toLocaleTimeString(),
    };
    setMessages((prev) => [...prev, newMessage]);

    // Dummy agent reply after 1 sec
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "agent",
          content: "🌤️ Dummy weather reply!",
          time: new Date().toLocaleTimeString(),
        },
      ]);
    }, 1000);
  };

  const clearMessages = () => setMessages([]);

  return (
    <div className="bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl flex flex-col h-[80vh] w-full max-w-md border border-white/20">
      {/* Header */}
      <header className="flex items-center justify-between bg-white/20 backdrop-blur-lg text-gray-900 px-4 py-3 rounded-t-2xl border-b border-white/20">
        <h1 className="text-lg font-semibold">💬 Weather Chat</h1>
        <button
          onClick={clearMessages}
          className="text-sm px-3 py-1 bg-white/20 rounded hover:bg-white/30 transition"
        >
          Clear
        </button>
      </header>

      {/* Messages */}
      <main className="flex-1 overflow-hidden">
        <MessageList messages={messages} />
      </main>

      {/* Input */}
      <footer className="border-t border-white/20 bg-white/20 backdrop-blur-lg px-3 py-2 rounded-b-2xl">
        <ChatInput onSend={sendMessage} />
      </footer>
    </div>
  );
}

