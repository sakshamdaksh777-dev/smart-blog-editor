import { INSERT_TABLE_COMMAND } from "@lexical/table";
import type { LexicalEditor } from "lexical";

export function insertTable(editor: LexicalEditor) {
  editor.dispatchCommand(
    INSERT_TABLE_COMMAND,
    {
      rows: 3,
      columns: 3,
      includeHeaders: false,
    } as unknown as never
  );
}
