import React from "react";

import { DecoratorNode } from "lexical";

import type { NodeKey } from "lexical";
import katex from "katex";
import "katex/dist/katex.min.css";

export class MathNode extends DecoratorNode<React.ReactNode> {
  __formula: string;

  static getType(): string {
    return "math";
  }

  static clone(node: MathNode): MathNode {
    return new MathNode(node.__formula, node.__key);
  }

  constructor(formula: string, key?: NodeKey) {
    super(key);
    this.__formula = formula;
  }

  createDOM(): HTMLElement {
    return document.createElement("span");
  }

  updateDOM(): boolean {
    return false;
  }

  decorate(): React.ReactNode {
    return (
      <span
        dangerouslySetInnerHTML={{
          __html: katex.renderToString(this.__formula, {
            throwOnError: false,
          }),
        }}
      />
    );
  }

  exportJSON() {
    return {
      type: "math",
      version: 1,
      formula: this.__formula,
    };
  }

static importJSON(serializedNode: {
  type: string;
  version: number;
  formula: string;
}): MathNode {
  return new MathNode(serializedNode.formula);
}

}
