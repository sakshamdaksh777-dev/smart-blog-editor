import { create } from "zustand";

interface EditorState {
  content: string;
  setContent: (value: string) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  content: "",
  setContent: (value) => set({ content: value }),
}));
