import React from "react";

export default function InterestChip({ label, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm ${
        selected
          ? "bg-fuchsia-600 text-white"
          : "bg-gray-100 text-gray-700"
      }`}
    >
      {label}
    </button>
  );
}
