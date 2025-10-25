// src/ChatBox.jsx
import React, { useState } from "react";
import { analyzeEmotion } from "./analyzeEmotion";

export default function ChatBox({ onMoodChange, onMessageSend }) {
  const [message, setMessage] = useState("");

  // 👉 Real-time mood detection as the user types
  const handleTyping = (e) => {
    const value = e.target.value;
    setMessage(value);

    if (value.trim().length > 0) {
      const mood = analyzeEmotion(value);
      onMoodChange(mood);
    } else {
      onMoodChange("neutral");
    }
  };

  const handleSend = () => {
    if (!message.trim()) return;
    onMessageSend(message);
    setMessage("");
    onMoodChange("neutral"); // reset after sending
  };

  return (
    <div className="flex p-4 gap-2 w-full max-w-md">
      <input
        type="text"
        value={message}
        onChange={handleTyping}
        placeholder="Type your mood... 😄"
        className="flex-1 p-2 rounded border outline-none"
      />
      <button
        onClick={handleSend}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Send
      </button>
    </div>
  );
}
