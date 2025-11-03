import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

export default function App() {
  const [selectedChat, setSelectedChat] = useState("General");

  return (
    <div className="flex h-screen bg-neutral-900 text-white">
      <Sidebar selectedChat={selectedChat} setSelectedChat={setSelectedChat} />
      <ChatWindow chatName={selectedChat} />
    </div>
  );
}
