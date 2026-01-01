import React from "react";

export default function NavItem({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center h-12 w-16 ${
        active ? "text-fuchsia-600" : "text-slate-500"
      }`}
    >
      {icon}
      <span className="text-[11px] mt-1">{label}</span>
    </button>
  );
}
