// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import QuillEditor from "react-quill";
// import "react-quill/dist/quill.snow.css";

// const RichTextEditor = ({
//   onRichTextEditorChange,
//   defaultValue,
// }: {
//   onRichTextEditorChange: (value: any) => void;
//   defaultValue: string;
// }) => {
//   const [value, setValue] = useState(defaultValue);

//   useEffect(() => {
//     setValue(defaultValue);
//   }, [defaultValue]);

//   const modules = useMemo(
//     () => ({
//       toolbar: {
//         container: [
//           [{ header: [3, 4, 5, false] }],
//           ["bold", "italic", "underline", "strike", "blockquote"],
//           [{ color: [] }],
//           [{ list: "ordered" }, { list: "bullet" }],
//           ["link"],
//           ["clean"],
//         ],
//       },
//       clipboard: {
//         matchVisual: true,
//       },
//     }),
//     []
//   );

//   return (
//     <QuillEditor
//       theme="snow"
//       value={value}
//       modules={modules}
//       onChange={(e: any) => {
//         setValue(e);
//         onRichTextEditorChange({ target: { name: "workSummary", value: e } });
//       }}
//       className="mt-2"
//       style={{ borderColor: "#E5E7EB" }}
//     />
//   );
// };

// export default RichTextEditor;

// "use client";

// import React, { useState, useEffect } from "react";
// import dynamic from "next/dynamic";
// import "react-quill/dist/quill.snow.css";

// const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

// interface RichTextEditorProps {
//   defaultValue?: string;
//   onRichTextEditorChange: (value: string) => void;
// }

// const RichTextEditor: React.FC<RichTextEditorProps> = ({
//   defaultValue = "",
//   onRichTextEditorChange,
// }) => {
//   const [value, setValue] = useState(defaultValue);

//   const handleChange = (content: string) => {
//     setValue(content);
//     onRichTextEditorChange(content);
//   };

//   useEffect(() => {
//     if (typeof window !== "undefined") {
//       const Quill = require("react-quill").Quill;

//       // ✅ Remove font size support completely
//       if (Quill.imports["formats/size"]) {
//         delete Quill.imports["formats/size"];
//       }

//       // ✅ Register only allowed fonts
//       const Font = Quill.import("formats/font");
//       Font.whitelist = [
//         "arial",
//         "times-new-roman",
//         "georgia",
//         "courier-new",
//         "verdana",
//         "roboto",
//         "poppins",
//         "inter",
//       ];
//       Quill.register(Font, true);
//     }
//   }, []);

//   // ✅ Toolbar with no font size, only font family + basic formatting
//   const modules = {
//     toolbar: [
//       [{ font: [] }], // Only font family
//       ["bold", "italic", "underline", "strike"], // Formatting
//       [{ list: "ordered" }, { list: "bullet" }],
//       [{ align: [] }],
//       ["link"],
//       ["clean"],
//     ],
//   };

//   // ✅ Allowed formats (no "size")
//   const formats = [
//     "font",
//     "bold",
//     "italic",
//     "underline",
//     "strike",
//     "list",
//     "bullet",
//     "align",
//     "link",
//   ];

//   return (
//     <div className="bg-white border rounded-md">
//       <ReactQuill
//         theme="snow"
//         value={value}
//         onChange={handleChange}
//         modules={modules}
//         formats={formats}
//         placeholder="Write here..."
//       />
//     </div>
//   );
// };

// export default RichTextEditor;

// components/common/RichTextEditor.tsx
"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

interface RichTextEditorProps {
  defaultValue?: string;
  onRichTextEditorChange: (value: string) => void;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ defaultValue = "", onRichTextEditorChange }) => {
  const [value, setValue] = useState(defaultValue);

  const handleChange = (content: string) => {
    setValue(content);
    onRichTextEditorChange(content);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Ensure Quill is available and remove size format if present
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const Quill = require("react-quill").Quill;
      if (Quill && Quill.imports && Quill.imports["formats/size"]) {
        delete Quill.imports["formats/size"];
      }

      // Optionally restrict font families in editor toolbar (list here should match your availableFonts if desired)
      try {
        const Font = Quill.import("formats/font");
        Font.whitelist = ["Poppins", "Roboto", "Inter", "Open Sans", "Lato", "Montserrat", "Playfair Display"];
        Quill.register(Font, true);
      } catch (e) {
        // ignore if cannot register
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const modules = {
    toolbar: [
      [{ font: [] }], // font family only (no size)
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ align: [] }],
      ["link"],
      ["clean"],
    ],
  };

  const formats = [
    "font",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "bullet",
    "align",
    "link",
  ];

  return (
    <div className="bg-white border rounded-md">
      <ReactQuill theme="snow" value={value} onChange={handleChange} modules={modules} formats={formats} placeholder="Write here..." />
    </div>
  );
};

export default RichTextEditor;
