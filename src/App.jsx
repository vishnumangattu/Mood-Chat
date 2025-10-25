// src/App.jsx
import React, { useState } from "react";
import ChatBox from "./ChatBox";

export default function App() {
  const [mood, setMood] = useState("neutral");
  const [messages, setMessages] = useState([]);

  const handleMessageSend = (msg) => {
    setMessages((prev) => [...prev, msg]);
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center transition-all duration-700 ${
        mood === "happy"
          ? "bg-yellow-200 text-black"
          : mood === "sad"
          ? "bg-gray-800 text-white"
          : "bg-blue-100 text-black"
      }`}
    >
      <h1 className="text-3xl mb-4 font-bold">🪄 Mood Chat</h1>

      <div className="w-full max-w-md bg-white/10 rounded-lg p-4 backdrop-blur-sm mb-4 shadow">
        {messages.length === 0 && (
          <p className="text-center opacity-70">No messages yet 😎</p>
        )}
        {messages.map((m, i) => (
          <div key={i} className="my-1 p-2 rounded bg-white/20">
            {m}
          </div>
        ))}
      </div>

      <ChatBox onMoodChange={setMood} onMessageSend={handleMessageSend} />
    </div>
  );
}
