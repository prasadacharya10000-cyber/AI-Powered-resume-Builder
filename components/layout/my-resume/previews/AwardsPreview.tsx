"use client";

import { useFormContext } from "@/lib/context/FormProvider";
import { themeColors } from "@/lib/utils";
import React from "react";

const AwardsPreview = () => {
  const { formData } = useFormContext();

  if (!formData?.awards?.length) return null;

  return (
    <div className="my-6">
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{ color: formData?.themeColor || themeColors[0] }}
      >
        Achievements / Awards
      </h2>
      <hr style={{ borderColor: formData?.themeColor || themeColors[0] }} />

      {formData.awards.map((award: any, i: number) => (
        <div key={i} className="my-4">
          <h3 className="font-semibold text-sm">{award.title}</h3>
          <div className="flex justify-between text-xs italic text-gray-600">
            <span>{award.issuer}</span>
            <span>{award.year}</span>
          </div>
          {award.description && (
            <p className="text-xs my-1 text-justify">{award.description}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default AwardsPreview;
