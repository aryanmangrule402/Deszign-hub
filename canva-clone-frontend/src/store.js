import { create } from "zustand";

const useStore = create((set) => ({
  shapes: [],
  addShape: (shape) => set((s) => ({ shapes: [...s.shapes, shape] })),
  updateShape: (id, attrs) =>
    set((s) => ({
      shapes: s.shapes.map((sh) => (sh.id === id ? { ...sh, ...attrs } : sh)),
    })),
  removeShape: (id) =>
    set((s) => ({ shapes: s.shapes.filter((sh) => sh.id !== id) })),
  selectedId: null,
  setSelectedId: (id) => set({ selectedId: id }),
  bringToTop: (id) =>
    set((s) => ({
      shapes: [
        ...s.shapes.filter((x) => x.id !== id),
        s.shapes.find((x) => x.id === id),
      ],
    })),

  // tools
 tool: "draw", // default tool
brushColor: "#000000",
brushSize: 4,
eraserSize: 20,
setTool: (tool) => set({ tool }),
setBrushColor: (color) => set({ brushColor: color }),
setBrushSize: (size) => set({ brushSize: size }),
setEraserSize: (size) => set({ eraserSize: size }),

}));

export default useStore;
