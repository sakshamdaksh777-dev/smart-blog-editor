import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  FORMAT_TEXT_COMMAND,
  $getSelection,
  $isRangeSelection,
} from "lexical";
import {
  INSERT_UNORDERED_LIST_COMMAND,
  INSERT_ORDERED_LIST_COMMAND,
} from "@lexical/list";

import { $createHeadingNode } from "@lexical/rich-text";

import { insertTable } from "./commands/insertTable";
import { insertMath } from "./commands/insertMath";
import { insertImage } from "./commands/insertImage";

export default function Toolbar() {
  const [editor] = useLexicalComposerContext();

  const handleImageUpload = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";

    input.onchange = (event: Event) => {
      const target = event.target as HTMLInputElement;
      const file = target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          insertImage(editor, reader.result);
        }
      };

      reader.readAsDataURL(file);
    };

    input.click();
  };

  const handleHeading = () => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        const heading = $createHeadingNode("h1");
        selection.insertNodes([heading]);
      }
    });
  };

  const buttonStyle =
    "bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg text-sm transition-all duration-200";

  return (
    <div className="flex flex-wrap gap-3 mb-4">
      {/* Bold */}
      <button
        onClick={() =>
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold")
        }
        className={buttonStyle}
      >
        Bold
      </button>

      {/* Italic */}
      <button
        onClick={() =>
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic")
        }
        className={buttonStyle}
      >
        Italic
      </button>

      {/* H1 */}
      <button onClick={handleHeading} className={buttonStyle}>
        H1
      </button>

      {/* Table */}
      <button
        onClick={() => insertTable(editor)}
        className={buttonStyle}
      >
        Table
      </button>

      {/* Math */}
      <button
        onClick={() => insertMath(editor)}
        className={buttonStyle}
      >
        Math
      </button>

      {/* Image */}
      <button
        onClick={handleImageUpload}
        className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm text-white transition-all duration-200"
      >
        Image
      </button>
      <button
  onClick={() =>
    editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined)
  }
>
  Bullet List
</button>

<button
  onClick={() =>
    editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined)
  }
>
  Numbered List
</button>

    </div>
  );
}
