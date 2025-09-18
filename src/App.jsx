


import ChatWindow from "./components/ChatWindow";
import bgImage from "./assets/weather-bg.jpg"; // yaha tumhari file ka naam use kiya

export default function App() {
  return (
    <div
      className="flex items-center justify-center h-screen w-screen"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <ChatWindow />
    </div>
  );
}

