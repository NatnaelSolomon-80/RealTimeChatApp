import React from "react";
import { FaComments, FaUserFriends } from "react-icons/fa";

export default function Sidebar({ selectedChat, setSelectedChat }) {
  const chats = ["General", "Developers", "Designers", "Random"];

  return (
    <div className="w-64 bg-neutral-800 border-r border-neutral-700 flex flex-col">
      <div className="p-4 text-xl font-bold flex items-center gap-2 border-b border-neutral-700">
        <FaComments className="text-indigo-400" />
        ChatZone
      </div>
      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <div
            key={chat}
            onClick={() => setSelectedChat(chat)}
            className={`px-5 py-3 cursor-pointer transition-all duration-200 ${
              selectedChat === chat
                ? "bg-indigo-600 text-white"
                : "hover:bg-neutral-700"
            }`}
          >
            {chat}
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-neutral-700 text-sm flex items-center gap-2 text-neutral-400">
        <FaUserFriends /> {chats.length} Channels
      </div>
    </div>
  );
}
