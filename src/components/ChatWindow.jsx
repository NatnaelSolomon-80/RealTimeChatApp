import React, { useState } from "react";
import { motion } from "framer-motion";
import Message from "./Message";
import { FaPaperPlane } from "react-icons/fa";

export default function ChatWindow({ chatName }) {
  const [messages, setMessages] = useState([
    { id: 1, sender: "AI Bot 🤖", text: "Hey there! Ready to chat?" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), sender: "You", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: "AI Bot 🤖", text: "Cool! Tell me more 😄" },
      ]);
    }, 800);
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="p-4 border-b border-neutral-700 bg-neutral-800">
        <h2 className="text-lg font-semibold text-indigo-400">#{chatName}</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-neutral-900">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Message sender={msg.sender} text={msg.text} />
          </motion.div>
        ))}
      </div>

      <div className="p-4 border-t border-neutral-700 flex gap-2 bg-neutral-800">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type your message..."
          className="flex-1 px-4 py-2 rounded-lg bg-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition flex items-center justify-center"
        >
          <FaPaperPlane />
        </button>
      </div>
    </div>
  );
}
