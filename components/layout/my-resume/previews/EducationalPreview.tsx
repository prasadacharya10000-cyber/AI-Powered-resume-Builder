// import { useFormContext } from "@/lib/context/FormProvider";
// import { themeColors } from "@/lib/utils";
// import React from "react";

// const EducationalPreview = () => {
//   const { formData } = useFormContext();

//   return (
//     <div className="my-6">
//       <h2
//         className="text-center font-bold text-sm mb-2"
//         style={{
//           color: formData?.themeColor || themeColors[0],
//         }}
//       >
//         Education
//       </h2>
//       <hr
//         style={{
//           borderColor: formData?.themeColor || themeColors[0],
//         }}
//       />

//       {formData?.education.map((education: any, index: number) => (
//         <div key={index} className="my-5">
//           {/* University name */}
//           <h2
//             className="text-sm font-bold"
//             style={{
//               color: formData?.themeColor || themeColors[0],
//             }}
//           >
//             {education.universityName}
//           </h2>

//           {/* Degree, Major, CGPA and Dates */}
//           <h2 className="text-xs flex justify-between items-start">
//             <div>
//               {/* Degree & Major */}
//               {education?.degree}
//               {education?.degree && education?.major && " in "}
//               {education?.major}

//               {/* ✅ CGPA — shown only if provided */}
//               {education?.cgpa && (
//                 <span className="ml-1 text-gray-700 font-medium">
//                   {"("}CGPA: {education.cgpa}
//                   {")"}
//                 </span>
//               )}
//             </div>

//             {/* Dates */}
//             <span>
//               {education?.startDate}
//               {education?.startDate &&
//                 (education?.endDate || education?.endDate === "") &&
//                 " to "}
//               {education?.startDate && education?.endDate == ""
//                 ? "Present"
//                 : education.endDate}
//             </span>
//           </h2>

//           {/* Description */}
//           {education?.description && (
//             <p className="text-xs my-2 text-justify">{education?.description}</p>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// };

// export default EducationalPreview;

// "use client";

// import { useFormContext } from "@/lib/context/FormProvider";
// import { themeColors } from "@/lib/utils";
// import React from "react";

// const EducationalPreview: React.FC = () => {
//   const { formData } = useFormContext();

//   if (!formData?.education || formData.education.length === 0) return null;

//   // Top-level verified CGPA (should be set only when verification succeeds)
//   const verifiedCgpa = formData?.cgpa;
//   const showVerifiedCgpa = Boolean(formData?.cgpaVerified && verifiedCgpa !== undefined && verifiedCgpa !== "");

//   return (
//     <div className="my-6">
//       <h2
//         className="text-center font-bold text-sm mb-2"
//         style={{
//           color: formData?.themeColor || themeColors[0],
//         }}
//       >
//         Education
//       </h2>
//       <hr
//         style={{
//           borderColor: formData?.themeColor || themeColors[0],
//         }}
//       />

//       {formData.education.map((education: any, index: number) => (
//         <div key={index} className="my-5">
//           {/* University name */}
//           <h2
//             className="text-sm font-bold"
//             style={{
//               color: formData?.themeColor || themeColors[0],
//             }}
//           >
//             {education.universityName}
//           </h2>

//           {/* Degree, Major and Dates */}
//           <h2 className="text-xs flex justify-between items-start">
//             <div>
//               {/* Degree & Major */}
//               {education?.degree}
//               {education?.degree && education?.major && " in "}
//               {education?.major}
//               {/* NOTE: Do NOT render per-entry CGPA (education.cgpa) here */}
//             </div>

//             {/* Dates */}
//             <span>
//               {education?.startDate}
//               {education?.startDate &&
//                 (education?.endDate || education?.endDate === "") &&
//                 " to "}
//               {education?.startDate && education?.endDate === "" ? "Present" : education.endDate}
//             </span>
//           </h2>

//           {/* Description */}
//           {education?.description && (
//             <p className="text-xs my-2 text-justify">{education?.description}</p>
//           )}
//         </div>
//       ))}

//       {/* Show verified CGPA once (only when top-level verification flag is true) */}
//       {showVerifiedCgpa && (
//         <div className="mt-2 text-sm">
//           <span className="font-semibold">CGPA:</span>{" "}
//           <span>{verifiedCgpa}</span>
//           {/* optional verified badge:
//             <span className="ml-2 text-xs text-green-600">Verified</span>
//           */}
//         </div>
//       )}
//     </div>
//   );
// };

// export default EducationalPreview;


"use client";

import { useFormContext } from "@/lib/context/FormProvider";
import { themeColors } from "@/lib/utils";
import React from "react";

const EducationalPreview: React.FC = () => {
  const { formData } = useFormContext();

  if (!formData?.education || formData.education.length === 0) return null;

  // top-level verified fields
  const verifiedCgpa = formData?.cgpa;
  const showVerified = Boolean(formData?.cgpaVerified && verifiedCgpa !== undefined && verifiedCgpa !== "");
  const verifiedIndex = typeof formData?.cgpaVerifiedIndex === "number" ? formData.cgpaVerifiedIndex : null;

  return (
    <div className="my-6">
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{
          color: formData?.themeColor || themeColors[0],
        }}
      >
        Education
      </h2>
      <hr
        style={{
          borderColor: formData?.themeColor || themeColors[0],
        }}
      />

      {formData.education.map((education: any, index: number) => (
        <div key={index} className="my-5">
          {/* University name */}
          <h2
            className="text-sm font-bold"
            style={{
              color: formData?.themeColor || themeColors[0],
            }}
          >
            {education.universityName}
          </h2>

          {/* Degree, Major, CGPA and Dates */}
          <h2 className="text-xs flex justify-between items-start">
            <div>
              {/* Degree & Major */}
              {education?.degree}
              {education?.degree && education?.major && " in "}
              {education?.major}

              {/* print verified CGPA inline only if this entry is the verified one */}
              {showVerified && verifiedIndex === index && (
                <span className="ml-1 text-gray-700 font-medium">
                  {"("}CGPA: {verifiedCgpa}
                  {")"}
                </span>
              )}
            </div>

            {/* Dates */}
            <span>
              {education?.startDate}
              {education?.startDate &&
                (education?.endDate || education?.endDate === "") &&
                " to "}
              {education?.startDate && education?.endDate === "" ? "Present" : education.endDate}
            </span>
          </h2>

          {/* Description */}
          {education?.description && (
            <p className="text-xs my-2 text-justify">{education?.description}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default EducationalPreview;
