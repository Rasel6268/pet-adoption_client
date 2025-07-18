import React, { useMemo } from "react";
import { Slate, Editable, withReact } from "slate-react";
import { createEditor } from "slate";
import { withHistory } from "slate-history";

const SlateEditor = ({ value, onChange }) => {
  const editor = useMemo(() => withHistory(withReact(createEditor())), []);

  const initialValue = Array.isArray(value) && value.length > 0
    ? value
    : [{ type: "paragraph", children: [{ text: "" }] }];

  return (
    <Slate editor={editor} value={initialValue} onChange={onChange}>
      <Editable
        placeholder="Write detailed information about the pet..."
        spellCheck
        autoFocus
        style={{
          border: "1px solid #ddd",
          borderRadius: 4,
          minHeight: 150,
          padding: "8px",
          backgroundColor: "white",
        }}
      />
    </Slate>
  );
};

export default SlateEditor;
