import type { LexicalEditor } from "lexical";
import { $insertNodes, $createParagraphNode } from "lexical";
import { ImageNode } from "../nodes/ImageNode";

export function insertImage(editor: LexicalEditor, src: string) {
  editor.update(() => {
    const imageNode = new ImageNode(src);
    const paragraph = $createParagraphNode();
    paragraph.append(imageNode);
    $insertNodes([paragraph]);
  });
}
