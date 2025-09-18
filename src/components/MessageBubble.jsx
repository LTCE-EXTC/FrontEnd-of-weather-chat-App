


export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[70%] px-4 py-2 rounded-2xl shadow-md backdrop-blur-sm ${
          isUser
            ? "bg-green-500/70 text-white rounded-br-none"
            : "bg-gray-200/70 text-gray-900 rounded-bl-none"
        }`}
      >
        <div className="whitespace-pre-wrap">{message.content}</div>
        <div
          className={`text-[11px] mt-1 ${
            isUser ? "text-white/80" : "text-gray-700/80"
          }`}
        >
          {message.time}
        </div>
      </div>
    </div>
  );
}
