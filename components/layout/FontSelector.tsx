// "use client";

// import React, { useEffect, useState } from "react";
// import { Button } from "@/components/ui/button";
// import { availableFonts } from "@/lib/fields";
// import { updateResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { useToast } from "@/components/ui/use-toast";

// const FontSelector = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const [font, setFont] = useState(formData?.themeFont || availableFonts[0].value);
//   const [fontSize, setFontSize] = useState(Number(formData?.fontSize) || 14);

//   // Sync state if formData changes
//   useEffect(() => {
//     setFont(formData?.themeFont || availableFonts[0].value);
//     setFontSize(Number(formData?.fontSize) || 14);
//   }, [formData]);

//   const onUpdate = async (newFont: string, newSize: number) => {
//     setFont(newFont);
//     setFontSize(newSize);

//     // Update local form context (so ResumePreview updates immediately)
//     handleInputChange({ target: { name: "themeFont", value: newFont } });
//     handleInputChange({ target: { name: "fontSize", value: newSize.toString() } });

//     // Persist to DB
//     const res = await updateResume({
//       resumeId: params.id,
//       updates: { themeFont: newFont, fontSize: String(newSize) },
//     });

//     if (res.success) {
//       toast({ title: "Saved", description: "Font settings updated." });
//     } else {
//       toast({ title: "Error", description: res?.error, variant: "destructive" });
//     }
//   };

//   return (
//     <div className="flex items-center gap-3 bg-white shadow p-3 rounded-md border">
//       {/* Font Selector */}
//       <select
//         className="px-3 py-2 border rounded focus:outline-none"
//         value={font}
//         onChange={(e) => onUpdate(e.target.value, fontSize)}
//       >
//         {availableFonts.map((f) => (
//           <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>
//             {f.label}
//           </option>
//         ))}
//       </select>

//       {/* Font Size Selector */}
//       <input
//         type="number"
//         min={8}
//         max={28}
//         value={fontSize}
//         onChange={(e) => onUpdate(font, Number(e.target.value))}
//         className="w-20 px-2 py-2 border rounded focus:outline-none"
//       />
//     </div>
//   );
// };

// export default FontSelector;

// "use client";

// import React, { useEffect, useState } from "react";
// import { Button } from "@/components/ui/button";
// import { availableFonts } from "@/lib/fields";
// import { updateResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { useToast } from "@/components/ui/use-toast";

// const FontSelector = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const [font, setFont] = useState<string>(formData?.themeFont || availableFonts[0].value);

//   // Sync state if formData changes
//   useEffect(() => {
//     setFont(formData?.themeFont || availableFonts[0].value);
//   }, [formData]);

//   const onUpdate = async (newFont: string) => {
//     setFont(newFont);

//     // Update local form context (so ResumePreview updates immediately)
//     handleInputChange({ target: { name: "themeFont", value: newFont } });

//     // Persist to DB (only themeFont, no fontSize)
//     const res = await updateResume({
//       resumeId: params.id,
//       updates: { themeFont: newFont },
//     });

//     if (res.success) {
//       toast({ title: "Saved", description: "Font updated." });
//     } else {
//       toast({ title: "Error", description: res?.error, variant: "destructive" });
//     }
//   };

//   return (
//     <div className="flex items-center gap-3 bg-white shadow p-3 rounded-md border">
//       {/* Font Selector */}
//       <select
//         className="px-3 py-2 border rounded focus:outline-none"
//         value={font}
//         onChange={(e) => onUpdate(e.target.value)}
//       >
//         {availableFonts.map((f) => (
//           <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>
//             {f.label}
//           </option>
//         ))}
//       </select>

//       {/* (Optional) Preview button — keeps UI consistent; remove if you don't want it */}
//       <Button variant="ghost" size="sm" onClick={() => toast({ title: "Preview", description: `Previewing ${font}` })}>
//         Preview
//       </Button>
//     </div>
//   );
// };

// export default FontSelector;

// "use client";

// import React, { useEffect, useState } from "react";
// import { availableFonts } from "@/lib/fields";
// import { updateResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { useToast } from "@/components/ui/use-toast";

// const FontSelector = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();

//   // Default font or stored value
//   const [font, setFont] = useState<string>(formData?.themeFont || availableFonts[0].value);

//   // Sync state when formData changes
//   useEffect(() => {
//     setFont(formData?.themeFont || availableFonts[0].value);
//   }, [formData]);

//   const onUpdate = async (newFont: string) => {
//     setFont(newFont);

//     // Update context for instant resume preview update
//     handleInputChange({ target: { name: "themeFont", value: newFont } });

//     // Save to DB
//     const res = await updateResume({
//       resumeId: params.id,
//       updates: { themeFont: newFont },
//     });

//     if (res.success) {
//       toast({ title: "Font Updated", description: `${newFont} applied successfully.` });
//     } else {
//       toast({ title: "Error", description: res?.error, variant: "destructive" });
//     }
//   };

//   return (
//     <div className="flex items-center gap-3 bg-white shadow p-3 rounded-md border">
//       <select
//         className="px-3 py-2 border rounded focus:outline-none"
//         value={font}
//         onChange={(e) => onUpdate(e.target.value)}
//         style={{ fontFamily: font }}
//       >
//         {availableFonts.map((f) => (
//           <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>
//             {f.label}
//           </option>
//         ))}
//       </select>
//     </div>
//   );
// };

// export default FontSelector;


// "use client";

// import React, { useEffect, useState } from "react";
// import { updateResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { useToast } from "@/components/ui/use-toast";
// import { availableFonts } from "@/lib/fields";

// type Props = {
//   params: { id: string };
// };

// const GOOGLE_FONTS_LINK_ID = "font-selector-googlefonts";

// const FontSelector: React.FC<Props> = ({ params }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();

//   const defaultFont = formData?.themeFont || (availableFonts.length > 0 ? availableFonts[0].value : "Inter");
//   const [font, setFont] = useState<string>(defaultFont);

//   // load Google Fonts for every font in availableFonts (only once)
//   useEffect(() => {
//     // Avoid adding duplicate link tags
//     if (document.getElementById(GOOGLE_FONTS_LINK_ID)) return;

//     const families = availableFonts.map((f) => `family=${encodeURIComponent(f.value.replace(/ /g, "+"))}`).join("&");
//     const href = `https://fonts.googleapis.com/css2?${families}&display=swap`;

//     const link = document.createElement("link");
//     link.id = GOOGLE_FONTS_LINK_ID;
//     link.rel = "stylesheet";
//     link.href = href;
//     document.head.appendChild(link);

//     return () => {
//       // keep link for caching/fastness; do not remove on unmount
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   // sync when formData changes externally
//   useEffect(() => {
//     setFont(formData?.themeFont || defaultFont);
//   }, [formData, defaultFont]);

//   const onUpdate = async (newFont: string) => {
//     setFont(newFont);

//     // update local resume preview/context
//     handleInputChange({ target: { name: "themeFont", value: newFont } });

//     // persist to server
//     try {
//       const res = await updateResume({
//         resumeId: params.id,
//         updates: { themeFont: newFont },
//       });
//       if (res.success) {
//         toast({ title: "Font updated", description: `${newFont} applied.` });
//       } else {
//         toast({ title: "Error", description: res?.error ?? "Unable to save font", variant: "destructive" });
//       }
//     } catch (err: any) {
//       toast({ title: "Error", description: err?.message ?? "Unable to save font", variant: "destructive" });
//     }
//   };

//   return (
//     <div className="w-full sm:w-auto">
//       <label className="block text-sm font-medium text-slate-700 mb-2">Choose font</label>

//       <div className="flex items-center gap-3">
//         <select
//           value={font}
//           onChange={(e) => onUpdate(e.target.value)}
//           className="px-3 py-2 border rounded-md focus:outline-none"
//           style={{ fontFamily: font }}
//         >
//           {availableFonts.map((f) => (
//             <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>
//               {f.label}
//             </option>
//           ))}
//         </select>

//         {/* small sample */}
//         <div className="ml-2 hidden sm:block text-sm text-slate-600">Preview:</div>
//       </div>

//       {/* Live preview line — shows the selected font applied */}
//       <div className="mt-3 p-3 bg-white rounded-md border text-sm" style={{ fontFamily: font }}>
//         The quick brown fox jumps over the lazy dog — {font}
//       </div>
//     </div>
//   );
// };

// export default FontSelector;

// components/common/FontSelector.tsx
"use client";

import React, { useEffect, useState } from "react";
import { updateResume } from "@/lib/actions/resume.actions";
import { useFormContext } from "@/lib/context/FormProvider";
import { useToast } from "@/components/ui/use-toast";
import { availableFonts } from "@/lib/fields";

type Props = { params: { id: string } };
const GOOGLE_FONTS_LINK_ID = "font-selector-googlefonts";

const FontSelector: React.FC<Props> = ({ params }) => {
  const { formData, handleInputChange } = useFormContext();
  const { toast } = useToast();

  const defaultFont = formData?.themeFont || (availableFonts.length > 0 ? availableFonts[0].value : "Inter");
  const [font, setFont] = useState<string>(defaultFont);

  // Load Google Fonts (all families used in availableFonts)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (document.getElementById(GOOGLE_FONTS_LINK_ID)) return;

    const families = availableFonts
      .map((f) => `family=${encodeURIComponent(f.value.replace(/ /g, "+"))}`)
      .join("&");
    const href = `https://fonts.googleapis.com/css2?${families}&display=swap`;

    const link = document.createElement("link");
    link.id = GOOGLE_FONTS_LINK_ID;
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }, []);

  // Sync with formData
  useEffect(() => {
    setFont(formData?.themeFont || defaultFont);
  }, [formData, defaultFont]);

  const onUpdate = async (newFont: string) => {
    setFont(newFont);
    // update local context for instant preview elsewhere
    handleInputChange({ target: { name: "themeFont", value: newFont } });

    try {
      const res = await updateResume({
        resumeId: params.id,
        updates: { themeFont: newFont },
      });
      if (res.success) {
        toast({ title: "Font updated", description: `${newFont} applied.` });
      } else {
        toast({ title: "Error", description: res?.error ?? "Unable to save font", variant: "destructive" });
      }
    } catch (err: any) {
      toast({ title: "Error", description: err?.message ?? "Unable to save font", variant: "destructive" });
    }
  };

  return (
    <div className="w-full sm:w-auto">
      <label className="block text-sm font-medium text-slate-700 mb-2">Choose font</label>

      <div className="flex items-center gap-3">
        <select
          value={font}
          onChange={(e) => onUpdate(e.target.value)}
          className="px-3 py-2 border rounded-md focus:outline-none"
          style={{ fontFamily: font }}
        >
          {availableFonts.map((f) => (
            <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>
              {f.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FontSelector;
