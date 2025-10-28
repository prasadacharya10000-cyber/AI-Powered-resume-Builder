"use client";

import { useFormContext } from "@/lib/context/FormProvider";
import { themeColors } from "@/lib/utils";
import React from "react";

const CertificatesPreview = () => {
  const { formData } = useFormContext();

  if (!formData?.certificates?.length) return null;

  return (
    <div className="my-6">
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{ color: formData?.themeColor || themeColors[0] }}
      >
        Certifications
      </h2>
      <hr style={{ borderColor: formData?.themeColor || themeColors[0] }} />

      {formData.certificates.map((cert: any, i: number) => (
        <div key={i} className="my-4">
          <h3 className="font-semibold text-sm">{cert.certificateName}</h3>
          <div className="flex justify-between text-xs italic text-gray-600">
            <span>{cert.organization}</span>
            <span>{cert.year}</span>
          </div>
          {cert.description && (
            <p className="text-xs my-1 text-justify">{cert.description}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default CertificatesPreview;
