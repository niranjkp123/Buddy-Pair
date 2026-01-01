import React from "react";
import { Home, Compass, Users, MessageCircle } from "lucide-react";

export default function BottomNav({ onNavigate }) {
  return (
    <div
      className="
        h-16 bg-white shadow-lg rounded-2xl
        flex justify-around items-center
        fixed bottom-4 left-4 right-4   /* ✅ uplifted & not touching edges */
      "
    >
      {/* Home */}
      <button
        onClick={() => onNavigate("home")}
        className="flex flex-col items-center text-gray-600 hover:text-pink-500"
      >
        <Home size={22} />
        <span className="text-xs"></span>
      </button>

      {/* Discover */}
      <button
        onClick={() => onNavigate("discover")}
        className="flex flex-col items-center text-gray-600 hover:text-pink-500"
      >
        <Compass size={22} />
        <span className="text-xs"></span>
      </button>

      {/* Spin (Rainbow Ball) */}
      <button
        onClick={() => onNavigate("spin")}
        className="flex flex-col items-center"
      >
        <div className="rainbow-ball"></div>
        <span className="text-xs text-gray-600"></span>
      </button>

      {/* Matches */}
      <button
        onClick={() => onNavigate("matches")}
        className="flex flex-col items-center text-gray-600 hover:text-pink-500"
      >
        <Users size={22} />
        <span className="text-xs"></span>
      </button>

      {/* Chat */}
      <button
        onClick={() => onNavigate("chat")}
        className="flex flex-col items-center text-gray-600 hover:text-pink-500"
      >
        <MessageCircle size={22} />
        <span className="text-xs"></span>
      </button>
    </div>
  );
}
