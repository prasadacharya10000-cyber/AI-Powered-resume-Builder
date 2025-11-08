
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useFormContext } from "@/lib/context/FormProvider";
import { Label } from "@/components/ui/label";
import { availableFonts } from "@/lib/fields";

export default function FontControls() {
  const { formData, handleInputChange } = useFormContext();

  // derive a short family name (first family token) used for Google Fonts loading & CSS font-family
  const fontFamilies = useMemo(
    () =>
      availableFonts.map((f) => {
        // value is like: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue'"
        const first = String(f.value).split(",")[0].trim().replace(/['"]/g, "");
        return { label: f.label, value: f.value, family: first };
      }),
    []
  );

  // load Google Fonts for the available families (Inter, Roboto, Lora, Montserrat, Poppins)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const id = "font-controls-google-fonts";
    if (document.getElementById(id)) return;

    const familiesParam = fontFamilies
      .map((f) => `family=${encodeURIComponent(f.family.replace(/ /g, "+"))}`)
      .join("&");

    const href = `https://fonts.googleapis.com/css2?${familiesParam}&display=swap`;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }, [fontFamilies]);

  // current font (string equals the full value from availableFonts, e.g. "Inter, system-ui, ...")
  const currentFont = formData?.themeFont || availableFonts[0].value;
  const [selected, setSelected] = useState<string>(currentFont);

  // sync when external formData changes
  useEffect(() => {
    setSelected(formData?.themeFont || availableFonts[0].value);
  }, [formData]);

  const onChange = (val: string) => {
    setSelected(val);
    handleInputChange({ target: { name: "themeFont", value: val } });
  };

  return (
    <div className="p-5 bg-white shadow-lg rounded-lg border border-slate-200 my-4">
      <h2 className="text-lg font-semibold mb-3">🎨 Font Settings</h2>

      <div className="flex flex-col gap-3 items-start">
        <div className="w-full">
          <Label className="text-sm font-medium mb-1">Font Family</Label>

          <select
            className="w-full px-3 py-2 border rounded-md focus:outline-none"
            value={selected}
            onChange={(e) => onChange(e.target.value)}
            // apply the selected font to the select itself so the chosen option appears in its font
            style={{ fontFamily: selected }}
          >
            {fontFamilies.map((f) => (
              <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
