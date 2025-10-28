import { useFormContext } from "@/lib/context/FormProvider";
import { themeColors } from "@/lib/utils";
import React from "react";

const ProjectsPreview = () => {
  const { formData } = useFormContext();

  return (
    <div className="my-6">
      <h2 className="text-center font-bold text-sm mb-2" style={{ color: formData?.themeColor || themeColors[0] }}>
        Projects
      </h2>
      <hr style={{ borderColor: formData?.themeColor || themeColors[0] }} />
      {formData?.projects?.map((p: any, i: number) => (
        <div key={i} className="my-4">
          <h3 className="font-semibold text-sm">{p.title}{p.link ? <a href={p.link} target="_blank" rel="noreferrer" className="ml-2 text-xs text-blue-600">link</a> : null}</h3>
          <div className="text-xs flex justify-between">
            <div className="text-xs italic">{p.techStack}</div>
            <div className="text-xs">{p.startDate}{p.startDate && (p.endDate || p.endDate === "") && " to "}{p.startDate && p.endDate == "" ? "Present" : p.endDate}</div>
          </div>
          {p.description && <p className="text-xs my-1 text-justify">{p.description}</p>}
        </div>
      ))}
    </div>
  );
};

export default ProjectsPreview;
