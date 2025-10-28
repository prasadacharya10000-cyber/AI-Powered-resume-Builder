"use client";

import { useFormContext } from "@/lib/context/FormProvider";
import { themeColors } from "@/lib/utils";
import React from "react";

const InternshipsPreview = () => {
  const { formData } = useFormContext();

  if (!formData?.internships?.length) return null;

  return (
    <div className="my-6">
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{ color: formData?.themeColor || themeColors[0] }}
      >
        Internships
      </h2>
      <hr style={{ borderColor: formData?.themeColor || themeColors[0] }} />

      {formData.internships.map((intern: any, i: number) => (
        <div key={i} className="my-4">
          <h3 className="font-semibold text-sm">
            {intern.role}
            {intern.companyName && (
              <span className="text-xs text-gray-700 font-normal ml-1">
                @ {intern.companyName}
              </span>
            )}
          </h3>
          <div className="flex justify-between text-xs italic text-gray-600">
            <span>{intern.city}</span>
            <span>
              {intern.startDate}
              {intern.startDate && (intern.endDate || intern.endDate === "") && " to "}
              {intern.startDate && intern.endDate == "" ? "Present" : intern.endDate}
            </span>
          </div>
          {intern.description && (
            <p className="text-xs my-1 text-justify">{intern.description}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default InternshipsPreview;
