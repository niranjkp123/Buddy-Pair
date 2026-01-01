import React, { useState } from "react";
import { Heart, MessageSquare, Bookmark, MoreVertical, MapPin } from "lucide-react";

export default function ProfileCard({
  name,
  age,
  city,
  distance,
  match,
  interests = [],
  image, // ✅ new prop for profile image
}: {
  name: string;
  age: number;
  city: string;
  distance?: string;
  match?: string;
  interests?: string[];
  image?: string;
}) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-slate-200 aspect-[3/4] shadow">
      {/* ✅ Profile Image or fallback */}
      {image ? (
        <img src={image} alt={name} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-pink-200 to-violet-300 grid place-items-center text-5xl font-bold text-white/70">
          {name[0]}
        </div>
      )}

      {/* Overlay gradient for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      {/* Match badge */}
      {match && (
        <div className="absolute left-2 top-2 text-[11px] bg-fuchsia-600 text-white px-2 py-1 rounded-full shadow">
          {match} Match
        </div>
      )}

      {/* Distance */}
      {distance && (
        <div className="absolute left-2 top-8 text-[10px] bg-black/50 text-white px-2 py-0.5 rounded-full">
          {distance} away
        </div>
      )}

      {/* Action buttons */}
      <div className="absolute right-2 top-2 flex flex-col gap-2">
        <button
          onClick={() => setLiked(!liked)}
          className="size-9 rounded-full bg-white/90 grid place-items-center shadow"
        >
          <Heart className={`size-4 ${liked ? "fill-rose-500 stroke-rose-500" : ""}`} />
        </button>
        <button className="size-9 rounded-full bg-white/90 grid place-items-center shadow">
          <MessageSquare className="size-4" />
        </button>
        <button
          onClick={() => setSaved(!saved)}
          className="size-9 rounded-full bg-white/90 grid place-items-center shadow"
        >
          <Bookmark className={`size-4 ${saved ? "fill-violet-500 stroke-violet-500" : ""}`} />
        </button>
        <button
          onClick={() => setOpen(!open)}
          className="size-9 rounded-full bg-white/90 grid place-items-center shadow"
        >
          <MoreVertical className="size-4" />
        </button>
      </div>

      {/* Profile info */}
      <div className="absolute left-3 bottom-3 right-3 text-white">
        <div className="text-[13px] font-medium">
          {name}, {age}
        </div>
        <div className="flex items-center gap-1 text-[11px] opacity-90">
          <MapPin className="size-3" />
          <span>{city}</span>
        </div>

        {/* Interests */}
        {interests.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {interests.map((interest, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 text-[10px] bg-pink-100 text-pink-700 rounded-full"
              >
                {interest}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute right-2 top-40 bg-white/95 rounded-xl shadow-lg p-2 text-sm w-36">
          <button className="block w-full px-3 py-2 hover:bg-slate-100 text-left">View profile</button>
          <button className="block w-full px-3 py-2 hover:bg-slate-100 text-left">Report</button>
          <button className="block w-full px-3 py-2 hover:bg-slate-100 text-left">Share</button>
        </div>
      )}
    </div>
  );
}
