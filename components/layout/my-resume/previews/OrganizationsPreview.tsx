"use client";

import { useFormContext } from "@/lib/context/FormProvider";
import { themeColors } from "@/lib/utils";
import React from "react";

const OrganizationsPreview = () => {
  const { formData } = useFormContext();

  if (!formData?.organizations?.length) return null;

  return (
    <div className="my-6">
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{ color: formData?.themeColor || themeColors[0] }}
      >
        Organizations
      </h2>
      <hr style={{ borderColor: formData?.themeColor || themeColors[0] }} />

      {formData.organizations.map((org: any, i: number) => (
        <div key={i} className="my-4">
          <h3 className="font-semibold text-sm">
            {org.organizationName}
            {org.role && (
              <span className="text-xs text-gray-700 font-normal ml-1">
                — {org.role}
              </span>
            )}
          </h3>
          <div className="flex justify-between text-xs italic text-gray-600">
            <span>
              {org.startDate}
              {org.startDate && (org.endDate || org.endDate === "") && " to "}
              {org.startDate && org.endDate == "" ? "Present" : org.endDate}
            </span>
          </div>
          {org.description && (
            <p className="text-xs my-1 text-justify">{org.description}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default OrganizationsPreview;
