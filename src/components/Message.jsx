import React from "react";

export default function Message({ sender, text }) {
  const isUser = sender === "You";
  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"} w-full`}
    >
      <div
        className={`max-w-xs sm:max-w-sm px-4 py-2 rounded-2xl text-sm shadow ${
          isUser
            ? "bg-indigo-600 text-white rounded-br-none"
            : "bg-neutral-700 text-neutral-100 rounded-bl-none"
        }`}
      >
        <p className="font-semibold text-xs mb-1 opacity-80">{sender}</p>
        <p>{text}</p>
      </div>
    </div>
  );
}
