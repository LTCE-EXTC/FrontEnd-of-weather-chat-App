

import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex gap-2 items-end">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        rows={1}
        className="flex-1 resize-none px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
        placeholder="Type your message..."
      />
      <button
        onClick={handleSend}
        className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition shadow"
      >
        ➤
      </button>
    </div>
  );
}
