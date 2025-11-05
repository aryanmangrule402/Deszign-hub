import React, { useRef, useState, useEffect } from "react";
import { Stage, Layer, Line, Circle } from "react-konva";
import useStore from "./store";
import { v4 as uuidv4 } from "uuid";
import CanvasImage from "./components/CanvasImage";
import EditableText from "./components/EditableText";
import Toolbar from "./components/Toolbar";
import Navbar from './components/Navbar';

export default function App() {
  const stageRef = useRef();
  const {
    shapes,
    addShape,
    updateShape,
    selectedId,
    setSelectedId,
    removeShape,
    bringToTop,
    tool,
    brushColor,
    brushSize,
    eraserSize,
  } = useStore();

  const [lines, setLines] = useState([]);
  const isDrawing = useRef(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    const pos = e.target.getStage().getPointerPosition();
    isDrawing.current = true;

    if (tool === "draw" || tool === "erase") {
      setLines((prev) => [
        ...prev,
        {
          tool,
          color: brushColor,
          size: tool === "erase" ? eraserSize : brushSize,
          points: [pos.x, pos.y],
        },
      ]);
    } else {
      const clickedOnEmpty = e.target === e.target.getStage();
      if (clickedOnEmpty) setSelectedId(null);
    }
  };

  const handleMouseMove = (e) => {
    const stage = e.target.getStage();
    const point = stage.getPointerPosition();
    setCursorPos(point);

    if (!isDrawing.current) return;

    setLines((prev) => {
      const last = { ...prev[prev.length - 1] };
      last.points = last.points.concat([point.x, point.y]);
      const newLines = prev.slice(0, prev.length - 1).concat(last);
      return newLines;
    });
  };

  const handleMouseUp = () => (isDrawing.current = false);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Navbar/>
 <div className="pt-20 px-6">        
        <Toolbar />

        <div className="mt-4 flex gap-4">
          <div className="flex-1 bg-white shadow rounded p-4 relative">
            <Stage
              width={1000}
              height={600}
              ref={stageRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: 6,
                cursor:
                  tool === "draw"
                    ? "crosshair"
                    : tool === "erase"
                    ? "none" // hide default cursor for eraser
                    : "default",
              }}
            >
              {/* Image + Text Layer */}
              <Layer>
                {shapes.map((s) => {
                  if (s.type === "image")
                    return (
                      <CanvasImage
                        key={s.id}
                        shapeProps={s}
                        isSelected={selectedId === s.id}
                        onSelect={() => setSelectedId(s.id)}
                        onChange={(attrs) => updateShape(s.id, attrs)}
                      />
                    );
                  if (s.type === "text")
                    return (
                      <EditableText
                        key={s.id}
                        shapeProps={s}
                        isSelected={selectedId === s.id}
                        onSelect={() => setSelectedId(s.id)}
                        onChange={(attrs) => updateShape(s.id, attrs)}
                      />
                    );
                  return null;
                })}
              </Layer>

              {/* Drawing + Erasing Layer */}
              <Layer hitGraphEnabled={false}>
                {lines.map((line, i) => (
                  <Line
                    key={i}
                    points={line.points}
                    stroke={line.tool === "erase" ? "rgba(0,0,0,1)" : line.color}
                    strokeWidth={line.size}
                    globalCompositeOperation={
                      line.tool === "erase" ? "destination-out" : "source-over"
                    }
                    lineCap="round"
                    lineJoin="round"
                  />
                ))}
              </Layer>

              {/* 🧽 Eraser preview circle */}
              {tool === "erase" && (
                <Layer>
                  <Circle
                    x={cursorPos.x}
                    y={cursorPos.y}
                    radius={eraserSize / 2}
                    stroke="#333"
                    strokeWidth={1}
                    dash={[4, 4]}
                    opacity={0.7}
                  />
                </Layer>
              )}
            </Stage>
          </div>
        </div>
      </div>
    </div>
  );
}
