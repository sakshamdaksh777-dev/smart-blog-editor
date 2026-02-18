import { DecoratorNode } from "lexical";
import type { NodeKey } from "lexical";

export class ImageNode extends DecoratorNode<JSX.Element> {
  __src: string;

  static getType(): string {
    return "image";
  }

  static clone(node: ImageNode): ImageNode {
    return new ImageNode(node.__src, node.__key);
  }

  constructor(src: string, key?: NodeKey) {
    super(key);
    this.__src = src;
  }

  createDOM(): HTMLElement {
    return document.createElement("div");
  }

  updateDOM(): false {
    return false;
  }

  decorate(): JSX.Element {
    return (
      <img
        src={this.__src}
        alt="Uploaded"
        className="max-w-full rounded-lg my-4"
      />
    );
  }

  exportJSON() {
    return {
      type: "image",
      version: 1,
      src: this.__src,
    };
  }

  static importJSON(serializedNode: any): ImageNode {
    return new ImageNode(serializedNode.src);
  }
}
