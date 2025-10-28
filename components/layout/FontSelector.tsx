"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { availableFonts } from "@/lib/fields";
import { updateResume } from "@/lib/actions/resume.actions";
import { useFormContext } from "@/lib/context/FormProvider";
import { useToast } from "@/components/ui/use-toast";

const FontSelector = ({ params }: { params: { id: string } }) => {
  const { formData, handleInputChange } = useFormContext();
  const { toast } = useToast();
  const [font, setFont] = useState(formData?.themeFont || availableFonts[0].value);
  const [fontSize, setFontSize] = useState(Number(formData?.fontSize) || 14);

  // Sync state if formData changes
  useEffect(() => {
    setFont(formData?.themeFont || availableFonts[0].value);
    setFontSize(Number(formData?.fontSize) || 14);
  }, [formData]);

  const onUpdate = async (newFont: string, newSize: number) => {
    setFont(newFont);
    setFontSize(newSize);

    // Update local form context (so ResumePreview updates immediately)
    handleInputChange({ target: { name: "themeFont", value: newFont } });
    handleInputChange({ target: { name: "fontSize", value: newSize.toString() } });

    // Persist to DB
    const res = await updateResume({
      resumeId: params.id,
      updates: { themeFont: newFont, fontSize: String(newSize) },
    });

    if (res.success) {
      toast({ title: "Saved", description: "Font settings updated." });
    } else {
      toast({ title: "Error", description: res?.error, variant: "destructive" });
    }
  };

  return (
    <div className="flex items-center gap-3 bg-white shadow p-3 rounded-md border">
      {/* Font Selector */}
      <select
        className="px-3 py-2 border rounded focus:outline-none"
        value={font}
        onChange={(e) => onUpdate(e.target.value, fontSize)}
      >
        {availableFonts.map((f) => (
          <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>
            {f.label}
          </option>
        ))}
      </select>

      {/* Font Size Selector */}
      <input
        type="number"
        min={8}
        max={28}
        value={fontSize}
        onChange={(e) => onUpdate(font, Number(e.target.value))}
        className="w-20 px-2 py-2 border rounded focus:outline-none"
      />
    </div>
  );
};

export default FontSelector;
