import React, { useRef } from "react";
import { Text } from "react-konva";

export default function EditableText({ shapeProps, isSelected, onSelect, onChange }) {
  const textRef = useRef(null);

  const handleDblClick = () => {
    const textNode = textRef.current;
    const stage = textNode.getStage();
    const layer = textNode.getLayer();

    // 🧠 Important: temporarily disable canvas events
    stage.container().style.pointerEvents = "none";

    // Absolute position of text in browser viewport
    const textPosition = textNode.absolutePosition();
    const stageBox = stage.container().getBoundingClientRect();

    const areaPosition = {
      x: stageBox.left + textPosition.x,
      y: stageBox.top + textPosition.y,
    };

    // Create HTML textarea
    const textarea = document.createElement("textarea");
    document.body.appendChild(textarea);

    // Set initial text
    textarea.value = textNode.text();

    // Match text style
    textarea.style.position = "absolute";
    textarea.style.top = `${areaPosition.y}px`;
    textarea.style.left = `${areaPosition.x}px`;
    textarea.style.width = `${textNode.width() + 6}px`;
    textarea.style.fontSize = `${textNode.fontSize()}px`;
    textarea.style.fontFamily = textNode.fontFamily();
    textarea.style.color = textNode.fill();
    textarea.style.background = "white";
    textarea.style.border = "1px solid #ccc";
    textarea.style.borderRadius = "4px";
    textarea.style.padding = "2px 4px";
    textarea.style.margin = "0";
    textarea.style.outline = "none";
    textarea.style.resize = "none";
    textarea.style.overflow = "hidden";
    textarea.style.lineHeight = textNode.lineHeight();
    textarea.style.zIndex = "9999";
    textarea.style.boxShadow = "0 0 4px rgba(0,0,0,0.2)";
    textarea.style.transformOrigin = "left top";

    // Fix scaling if the canvas is zoomed
    const scale = textNode.getAbsoluteScale().x;
    textarea.style.transform = `scale(${scale})`;

    textarea.focus();

    // 🔥 Fix for typing not working
    setTimeout(() => {
      textarea.focus();
      textarea.selectionStart = textarea.value.length;
    }, 10);

    // Automatically resize height
    textarea.addEventListener("input", function () {
      textarea.style.height = "auto";
      textarea.style.height = textarea.scrollHeight + "px";
    });

    // Save function
    const save = () => {
      onChange({ ...shapeProps, text: textarea.value });
      document.body.removeChild(textarea);
      stage.container().style.pointerEvents = "auto";
      layer.batchDraw();
    };

    // Cancel (Esc)
    const cancel = () => {
      document.body.removeChild(textarea);
      stage.container().style.pointerEvents = "auto";
      layer.batchDraw();
    };

    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        save();
      } else if (e.key === "Escape") {
        e.preventDefault();
        cancel();
      }
    });

    textarea.addEventListener("blur", save);
  };

  return (
    <Text
      ref={textRef}
      {...shapeProps}
      onClick={onSelect}
      onDblClick={handleDblClick}
      draggable
      onDragEnd={(e) =>
        onChange({
          ...shapeProps,
          x: e.target.x(),
          y: e.target.y(),
        })
      }
    />
  );
}
