import React from "react";
import {
  Type,
  Image as ImageIcon,
  Brush,
  Download,
  MousePointer2,
  Eraser,
} from "lucide-react";
import useStore from "../store";

export default function Toolbar({ onAddText, onUpload, onExport }) {
  const {
    tool,
    setTool,
    brushColor,
    setBrushColor,
    brushSize,
    setBrushSize,
    eraserSize,
    setEraserSize,
  } = useStore();

  function handleUploadClick() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) onUpload(file);
    };
    input.click();
  }

  return (
    <div className="flex items-center justify-between bg-white shadow rounded-lg px-4 py-2 border">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setTool("select")}
          className={`p-2 rounded-md ${
            tool === "select" ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100"
          }`}
          title="Select"
        >
          <MousePointer2 size={20} />
        </button>

        <button
          onClick={onAddText}
          className="p-2 rounded-md hover:bg-gray-100"
          title="Add Text"
        >
          <Type size={20} />
        </button>

        <button
          onClick={handleUploadClick}
          className="p-2 rounded-md hover:bg-gray-100"
          title="Upload Image"
        >
          <ImageIcon size={20} />
        </button>

        <button
          onClick={() => setTool("draw")}
          className={`p-2 rounded-md ${
            tool === "draw" ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100"
          }`}
          title="Draw"
        >
          <Brush size={20} />
        </button>

        <button
          onClick={() => setTool("erase")}
          className={`p-2 rounded-md ${
            tool === "erase" ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100"
          }`}
          title="Erase"
        >
          <Eraser size={20} />
        </button>
      </div>

      {(tool === "draw" || tool === "erase") && (
        <div className="flex items-center gap-3">
          {tool === "draw" ? (
            <>
              <label className="text-sm text-gray-600">Color</label>
              <input
                type="color"
                value={brushColor}
                onChange={(e) => setBrushColor(e.target.value)}
                className="w-8 h-8 cursor-pointer border rounded"
              />
              <label className="text-sm text-gray-600">Size</label>
              <input
                type="range"
                min="2"
                max="20"
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
              />
            </>
          ) : (
            <>
              <label className="text-sm text-gray-600">Eraser Size</label>
              <input
                type="range"
                min="5"
                max="50"
                value={eraserSize}
                onChange={(e) => setEraserSize(Number(e.target.value))}
              />
            </>
          )}
        </div>
      )}

      <button
        onClick={onExport}
        className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        title="Export as PNG"
      >
        <Download size={18} />
        <span className="text-sm font-medium">Export</span>
      </button>
    </div>
  );
}
