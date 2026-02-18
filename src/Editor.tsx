import { useState, useEffect, useRef } from "react";
import Toolbar from "./Toolbar";
import { useEditorStore } from "./store/editorStore";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { ImageNode } from "./nodes/ImageNode";
import { HeadingNode } from "@lexical/rich-text";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";

import { TablePlugin } from "@lexical/react/LexicalTablePlugin";
import {
  TableNode,
  TableCellNode,
  TableRowNode,
} from "@lexical/table";

import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { ListNode, ListItemNode } from "@lexical/list";

import html2pdf from "html2pdf.js";

const config = {
  namespace: "SmartEditor",
  theme: {},
  onError(error: Error) {
    console.error(error);
  },
  nodes: [
    TableNode,
    TableCellNode,
    TableRowNode,
    ImageNode,
    HeadingNode,
    ListNode,
    ListItemNode,
  ],
};

export default function Editor() {
  const setContent = useEditorStore((state) => state.setContent);
  const saveTimeout = useRef<number | null>(null);

  const [preview, setPreview] = useState("");
  const [wordCount, setWordCount] = useState(0);

  // ✅ Restore from localStorage
  const handlePublish = async () => {
  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/posts/1/publish",
      { method: "POST" }
    );

    const data = await response.json();
    alert("Post Published ✅");
    console.log(data);
  } catch (error) {
    alert("Publish Failed ❌");
    console.error(error);
  }
};

  useEffect(() => {
    const saved = localStorage.getItem("editorContent");
    if (saved) {
      setContent(saved);
      setPreview(saved);
    }
  }, [setContent]);

  // ✅ PDF Export
  const handlePDFExport = () => {
    const element = document.getElementById("preview-content");
    if (!element) return;

    html2pdf()
      .from(element)
      .set({
        margin: 10,
        filename: "smart-editor.pdf",
        html2canvas: { scale: 2 },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      })
      .save();
  };

  return (
    <LexicalComposer initialConfig={config}>
      <div className="max-w-4xl mx-auto mt-10 p-6 bg-zinc-900 text-white rounded-2xl shadow-2xl">

        <ListPlugin />
        <Toolbar />

        <div className="mt-4 border border-zinc-700 rounded-xl p-4">
          <RichTextPlugin
            contentEditable={
              <ContentEditable className="min-h-[200px] outline-none text-lg" />
            }
            placeholder={
              <div className="opacity-30">
                Start writing your blog...
              </div>
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
        </div>

        <HistoryPlugin />

        {/* ✅ CLEAN DEBOUNCED AUTO-SAVE */}
        <OnChangePlugin
          onChange={(editorState) => {
            const json = JSON.stringify(editorState.toJSON());
            setContent(json);
            setPreview(json);

            // ✅ Word Count
            const words = json
              .replace(/[^a-zA-Z ]/g, " ")
              .trim()
              .split(/\s+/);

            setWordCount(words.filter(Boolean).length);

            // ✅ Debounce Logic
            if (saveTimeout.current) {
              clearTimeout(saveTimeout.current);
            }

            saveTimeout.current = window.setTimeout(async () => {
              try {
                console.log("Auto-saving...");

                await fetch("http://127.0.0.1:8000/api/posts/1", {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ content: json }),
                });

                localStorage.setItem("editorContent", json);
                console.log("Saved ✅");
              } catch (error) {
                console.error("Auto-save failed ❌", error);
              }
            }, 2000);
          }}
        />

        <TablePlugin hasCellMerge hasCellBackgroundColor />

        {/* Footer */}
        <div className="mt-4 flex justify-between text-sm text-zinc-400">
          <span>Words: {wordCount}</span>

          <div className="flex gap-2">
            <button
              onClick={() => {
                navigator.clipboard.writeText(preview);
                alert("JSON copied!");
              }}
              className="bg-zinc-700 px-3 py-1 rounded-md hover:bg-zinc-600"
            >
              Export JSON
            </button>

            <button
              onClick={handlePDFExport}
              className="bg-blue-600 px-3 py-1 rounded-md hover:bg-blue-500 text-white"
            >
              Export PDF
            </button>
            <button
  onClick={handlePublish}
  className="bg-green-600 px-3 py-1 rounded-md hover:bg-green-500 text-white"
>
  Publish
</button>

          </div>
        </div>

        {/* Preview */}
        <div
          id="preview-content"
          className="mt-6 p-4 bg-black rounded-xl text-green-400 text-xs max-h-60 overflow-auto"
        >
          <pre>{preview}</pre>
        </div>

      </div>
    </LexicalComposer>
  );
}
