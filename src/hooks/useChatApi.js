// import { useState, useCallback } from "react";
// import { API_URL, CHAT_THREAD_ID } from "../config";

// function buildRequestBody(userMessage) {
//   return {
//     messages: [{ role: "user", content: userMessage }],
//     runId: "weatherAgent",
//     maxRetries: 2,
//     maxSteps: 5,
//     temperature: 0.5,
//     topP: 1,
//     runtimeContext: {},
//     threadId: CHAT_THREAD_ID,
//     resourceId: "weatherAgent",
//   };
// }

// export default function useChatApi() {
//   const [messages, setMessages] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const clearMessages = useCallback(() => {
//     setMessages([]);
//     setError(null);
//   }, []);

//   const sendMessage = useCallback(async (text) => {
//     setError(null);
//     setIsLoading(true);

//     const userMsg = { role: "user", content: text, time: new Date().toISOString() };
//     setMessages((prev) => [...prev, userMsg]);

//     try {
//       const res = await fetch(API_URL, {
//         method: "POST",
//         headers: {
//           Accept: "*/*",
//           "Content-Type": "application/json",
//           "x-mastra-dev-playground": "true",
//         },
//         body: JSON.stringify(buildRequestBody(text)),
//       });

//       if (!res.ok) {
//         const txt = await res.text();
//         throw new Error(`API Error: ${res.status} ${txt}`);
//       }

//       const reader = res.body.getReader();
//       const decoder = new TextDecoder("utf-8");
//       let done = false;
//       let agentMsgContent = "";

//       while (!done) {
//         const { value, done: doneReading } = await reader.read();
//         done = doneReading;
//         if (value) {
//           const chunk = decoder.decode(value, { stream: true });
//           agentMsgContent += chunk;

//           setMessages((prev) => {
//             const idx = [...prev].reverse().findIndex((m) => m.role === "agent");
//             const realIdx = idx === -1 ? prev.length : prev.length - idx;
//             const newPrev = [...prev];
//             if (realIdx < prev.length) {
//               newPrev[realIdx] = {
//                 role: "agent",
//                 content: agentMsgContent,
//                 time: new Date().toISOString(),
//               };
//             } else {
//               newPrev.push({
//                 role: "agent",
//                 content: agentMsgContent,
//                 time: new Date().toISOString(),
//               });
//             }
//             return newPrev;
//           });
//         }
//       }

//       setIsLoading(false);
//     } catch (err) {
//       setIsLoading(false);
//       setError(err.message || "Unknown error");

//       setMessages((prev) => [
//         ...prev,
//         { role: "agent", content: `Error: ${err.message}`, time: new Date().toISOString() },
//       ]);
//     }
//   }, []);

//   return { messages, sendMessage, isLoading, error, clearMessages };
// }
