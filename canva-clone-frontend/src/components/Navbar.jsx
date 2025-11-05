import React from "react";
import { Palette, Brush, Type, Eraser, Image as ImageIcon, Save } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-white shadow-md z-50 flex items-center justify-between px-8">
      {/* --- Left: Logo --- */}
      <div className="flex items-center gap-2">
        <Palette size={28} className="text-indigo-600" />
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Dezign</h1>
      </div>

      {/* --- Middle: Tools --- */}
      {/* <div className="flex items-center gap-6">
        <button className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 transition">
          <Brush size={18} /> Draw
        </button>
        <button className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 transition">
          <Type size={18} /> Text
        </button>
        <button className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 transition">
          <Eraser size={18} /> Erase
        </button>
        <button className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 transition">
          <ImageIcon size={18} /> Upload
        </button>
        <button className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 transition">
          <Save size={18} /> Export
        </button>
      </div> */}

      {/* --- Right: User Actions --- */}
      <div className="flex items-center gap-3">
        <button className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
          Sign In
        </button>
      </div>
    </nav>
  );
}
