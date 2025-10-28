"use client";

import React from "react";
import { useFormContext } from "@/lib/context/FormProvider";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

const FONT_FAMILIES = [
  { label: "Inter", value: "Inter, sans-serif" },
  { label: "Roboto", value: "Roboto, sans-serif" },
  { label: "Poppins", value: "Poppins, sans-serif" },
  { label: "Open Sans", value: "Open Sans, sans-serif" },
  { label: "Montserrat", value: "Montserrat, sans-serif" },
  { label: "Lora", value: "Lora, serif" },
  { label: "Merriweather", value: "Merriweather, serif" },
  { label: "Times New Roman", value: "'Times New Roman', serif" },
  { label: "Courier New", value: "'Courier New', monospace" },
  { label: "Playfair Display", value: "Playfair Display, serif" },
];

export default function FontControls() {
  const { formData, handleInputChange } = useFormContext();

  const handleFontChange = (value: string) => {
    handleInputChange({
      target: { name: "themeFont", value },
    });
  };

  const handleFontSizeChange = (value: number[]) => {
    handleInputChange({
      target: { name: "fontSize", value: value[0].toString() },
    });
  };

  return (
    <div className="p-5 bg-white shadow-lg rounded-lg border border-slate-200 my-4">
      <h2 className="text-lg font-semibold mb-3">🎨 Font & Size Settings</h2>

      <div className="flex flex-col md:flex-row gap-5 items-center">
        {/* Font Selector */}
        <div className="flex flex-col w-full">
          <Label className="text-sm font-medium mb-1">Font Family</Label>
          <Select
            onValueChange={handleFontChange}
            value={formData?.themeFont || FONT_FAMILIES[0].value}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Choose a font" />
            </SelectTrigger>
            <SelectContent>
              {FONT_FAMILIES.map((f) => (
                <SelectItem key={f.value} value={f.value}>
                  <span style={{ fontFamily: f.value }}>{f.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Font Size */}
        <div className="flex flex-col w-full">
          <Label className="text-sm font-medium mb-1">Font Size</Label>
          <Slider
            defaultValue={[parseInt(formData?.fontSize || "14")]}
            min={10}
            max={24}
            step={1}
            onValueChange={handleFontSizeChange}
          />
          <span className="text-xs mt-1 text-gray-500">
            {formData?.fontSize || "14"}px
          </span>
        </div>
      </div>
    </div>
  );
}
