import React from "react";

export default function FilterChips({ filters, selected, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => onSelect(f)}
          className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
            selected === f
              ? "bg-fuchsia-600 text-white"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
