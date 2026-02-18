import { $createTextNode, $insertNodes } from "lexical";
import type { LexicalEditor } from "lexical";

export function insertMath(editor: LexicalEditor) {
  editor.update(() => {
    const mathNode = $createTextNode("$$a^2 + b^2 = c^2$$");
    $insertNodes([mathNode]);
  });
}
