// "use client";

// import React from "react";
// import { useFormContext } from "@/lib/context/FormProvider";
// import PersonalDetailsPreview from "./previews/PersonalDetailsPreview";
// import SkillsPreview from "./previews/SkillsPreview";
// import SummaryPreview from "./previews/SummaryPreview";
// import ExperiencePreview from "./previews/ExperiencePreview";
// import EducationalPreview from "./previews/EducationalPreview";
// import { themeColors } from "@/lib/utils";
// import { usePathname } from "next/navigation";

// const ResumePreview = ({ download = false }) => {
//   const { formData, setActiveFormIndex } = useFormContext();
//   const pathname = usePathname();

//   const isEditMode = pathname.endsWith("/edit");
//   const interactiveClass = isEditMode
//     ? "cursor-pointer hover:bg-gray-100 px-2 py-[1px] rounded"
//     : "";

//   const sections = [
//     {
//       index: 1,
//       component: <PersonalDetailsPreview />,
//       condition: true,
//     },
//     {
//       index: 2,
//       component: <SummaryPreview />,
//       condition: true,
//     },
//     {
//       index: 3,
//       component: <ExperiencePreview />,
//       condition: formData?.experience?.length > 0,
//     },
//     {
//       index: 4,
//       component: <EducationalPreview />,
//       condition: formData?.education?.length > 0,
//     },
//     {
//       index: 5,
//       component: <SkillsPreview />,
//       condition: formData?.skills?.length > 0,
//     },
//   ];

//   if (Object.keys(formData || {}).length === 0) {
//     return (
//       <div className="flex items-center justify-center">
//         <div className="w-[210mm] min-h-[297mm] rounded-sm shadow-lg skeleton" />
//       </div>
//     );
//   }

//   return (
//     <div className="flex items-center justify-center">
//       <div
//         className={`${
//           download ? "p-12" : "p-12"
//         } shadow-lg border-t-[20px] bg-white w-[210mm] min-h-[297mm] print:shadow-none`}
//         style={{
//           borderColor: formData?.themeColor || themeColors[0],
//         }}
//       >
//         {sections.map(
//           ({ index, component, condition }) =>
//             condition && (
//               <div
//                 key={index}
//                 onClick={
//                   isEditMode ? () => setActiveFormIndex(index) : undefined
//                 }
//                 className={interactiveClass}
//               >
//                 {component}
//               </div>
//             )
//         )}
//       </div>
//     </div>
//   );
// };

// export default ResumePreview;
// "use client";

// import React from "react";
// import { useFormContext } from "@/lib/context/FormProvider";
// import PersonalDetailsPreview from "./previews/PersonalDetailsPreview";
// import SkillsPreview from "./previews/SkillsPreview";
// import SummaryPreview from "./previews/SummaryPreview";
// import ExperiencePreview from "./previews/ExperiencePreview";
// import EducationalPreview from "./previews/EducationalPreview";
// import ProjectsPreview from "./previews/ProjectsPreview";
// import InternshipsPreview from "./previews/InternshipsPreview";
// import OrganizationsPreview from "./previews/OrganizationsPreview";
// import AwardsPreview from "./previews/AwardsPreview";
// import CertificatesPreview from "./previews/CertificatesPreview";
// import { themeColors } from "@/lib/utils";
// import { usePathname } from "next/navigation";

// const ResumePreview = ({ download = false }) => {
//   const { formData, setActiveFormIndex } = useFormContext();
//   const pathname = usePathname();
//   const isEditMode = pathname.endsWith("/edit");
//   const interactiveClass = isEditMode ? "cursor-pointer hover:bg-gray-100 px-2 py-[1px] rounded" : "";

//   const sections = [
//     { index: 1, component: <PersonalDetailsPreview />, condition: true },
//     { index: 2, component: <SummaryPreview />, condition: true },
//     { index: 3, component: <ExperiencePreview />, condition: formData?.experience?.length > 0 },
//     { index: 4, component: <EducationalPreview />, condition: formData?.education?.length > 0 },
//     { index: 5, component: <ProjectsPreview />, condition: formData?.projects?.length > 0 },
//     { index: 6, component: <InternshipsPreview />, condition: formData?.internships?.length > 0 },
//     { index: 7, component: <OrganizationsPreview />, condition: formData?.organizations?.length > 0 },
//     { index: 8, component: <AwardsPreview />, condition: formData?.awards?.length > 0 },
//     { index: 9, component: <CertificatesPreview />, condition: formData?.certificates?.length > 0 },
//     { index: 10, component: <SkillsPreview />, condition: formData?.skills?.length > 0 },
//   ];

//   if (Object.keys(formData || {}).length === 0) {
//     return (
//       <div className="flex items-center justify-center">
//         <div className="w-[210mm] min-h-[297mm] rounded-sm shadow-lg skeleton" />
//       </div>
//     );
//   }

//   const fontFamily = formData?.themeFont || "Inter, system-ui, -apple-system, 'Segoe UI', Roboto";
//   const fontSize = formData?.themeFontSize ? `${formData.themeFontSize}px` : "12px";

//   return (
//     <div className="flex items-center justify-center">
//       <div
//         className={`shadow-lg border-t-[20px] bg-white w-[210mm] min-h-[297mm] print:shadow-none`}
//         style={{
//           borderColor: formData?.themeColor || themeColors[0],
//           fontFamily,
//           fontSize,
//         }}
//       >
//         {sections.map(
//           ({ index, component, condition }) =>
//             condition && (
//               <div key={index} onClick={isEditMode ? () => setActiveFormIndex(index) : undefined} className={interactiveClass}>
//                 {component}
//               </div>
//             )
//         )}
//       </div>
//     </div>
//   );
// };

// export default ResumePreview;



// "use client";

// import React from "react";
// import { useFormContext } from "@/lib/context/FormProvider";
// import PersonalDetailsPreview from "./previews/PersonalDetailsPreview";
// import SkillsPreview from "./previews/SkillsPreview";
// import SummaryPreview from "./previews/SummaryPreview";
// import ExperiencePreview from "./previews/ExperiencePreview";
// import EducationalPreview from "./previews/EducationalPreview";
// import ProjectsPreview from "./previews/ProjectsPreview";
// import InternshipsPreview from "./previews/InternshipsPreview";
// import OrganizationsPreview from "./previews/OrganizationsPreview";
// import AwardsPreview from "./previews/AwardsPreview";
// import CertificatesPreview from "./previews/CertificatesPreview";
// import { themeColors } from "@/lib/utils";
// import { usePathname } from "next/navigation";

// interface ResumePreviewProps {
//   download?: boolean;
// }

// const ResumePreview: React.FC<ResumePreviewProps> = ({ download = false }) => {
//   const { formData, setActiveFormIndex } = useFormContext();
//   const pathname = usePathname();
//   const isEditMode = pathname?.endsWith?.("/edit");
//   const interactiveClass = isEditMode
//     ? "cursor-pointer hover:bg-gray-100 px-2 py-[1px] rounded"
//     : "";

//   const sections = [
//     { index: 1, component: <PersonalDetailsPreview />, condition: true },
//     { index: 2, component: <SummaryPreview />, condition: true },
//     { index: 3, component: <ExperiencePreview />, condition: formData?.experience?.length > 0 },
//     { index: 4, component: <EducationalPreview />, condition: formData?.education?.length > 0 },
//     { index: 5, component: <ProjectsPreview />, condition: formData?.projects?.length > 0 },
//     { index: 6, component: <InternshipsPreview />, condition: formData?.internships?.length > 0 },
//     { index: 7, component: <OrganizationsPreview />, condition: formData?.organizations?.length > 0 },
//     { index: 8, component: <AwardsPreview />, condition: formData?.awards?.length > 0 },
//     { index: 9, component: <CertificatesPreview />, condition: formData?.certificates?.length > 0 },
//     // keep skills last — finish button logic depends on this ordering in your UI
//     { index: 10, component: <SkillsPreview />, condition: formData?.skills?.length > 0 },
//   ];

//   // show skeleton while formData not loaded
//   if (!formData || Object.keys(formData).length === 0) {
//     return (
//       <div className="flex items-center justify-center">
//         <div className="w-[210mm] min-h-[297mm] rounded-sm shadow-lg skeleton" />
//       </div>
//     );
//   }

//   // CONSISTENT keys: themeFont and fontSize
//   // If your DB used different keys, adapt here, but standardize to these fields.
//   const fontFamily = formData?.themeFont || "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial";
//   // Accept number or string value; normalize to px string
//   const rawFontSize = formData?.fontSize ?? formData?.themeFontSize ?? "14"; // fallback if older code used themeFontSize
//   const fontSize = typeof rawFontSize === "number" ? `${rawFontSize}px` : `${String(rawFontSize).replace("px", "")}px`;

//   return (
//     <div className="flex items-center justify-center">
//       <div
//         className={`${
//           download ? "p-12" : "p-12"
//         } shadow-lg border-t-[20px] bg-white w-[210mm] min-h-[297mm] print:shadow-none`}
//         style={{
//           borderColor: formData?.themeColor || themeColors[0],
//           fontFamily: fontFamily,
//           fontSize: fontSize,
//           // ensure consistent line-height for printable output
//           lineHeight: 1.45,
//           // preserve word break for long content
//           wordBreak: "break-word",
//         }}
//       >
//         {sections.map(
//           ({ index, component, condition }) =>
//             condition && (
//               <div
//                 key={index}
//                 onClick={isEditMode ? () => setActiveFormIndex(index) : undefined}
//                 className={interactiveClass}
//               >
//                 {component}
//               </div>
//             )
//         )}
//       </div>
//     </div>
//   );
// };

// export default ResumePreview;



// "use client";

// import React from "react";
// import { useFormContext } from "@/lib/context/FormProvider";
// import PersonalDetailsPreview from "./previews/PersonalDetailsPreview";
// import SkillsPreview from "./previews/SkillsPreview";
// import SummaryPreview from "./previews/SummaryPreview";
// import ExperiencePreview from "./previews/ExperiencePreview";
// import EducationalPreview from "./previews/EducationalPreview";
// import ProjectsPreview from "./previews/ProjectsPreview";
// import InternshipsPreview from "./previews/InternshipsPreview";
// import OrganizationsPreview from "./previews/OrganizationsPreview";
// import AwardsPreview from "./previews/AwardsPreview";
// import CertificatesPreview from "./previews/CertificatesPreview";
// import { themeColors } from "@/lib/utils";
// import { usePathname } from "next/navigation";

// interface ResumePreviewProps {
//   download?: boolean;
// }

// const ResumePreview: React.FC<ResumePreviewProps> = ({ download = false }) => {
//   const { formData, setActiveFormIndex } = useFormContext();
//   const pathname = usePathname();
//   const isEditMode = pathname?.endsWith?.("/edit");
//   const interactiveClass = isEditMode
//     ? "cursor-pointer hover:bg-gray-100 px-2 py-[1px] rounded transition-colors duration-150"
//     : "";

//   // Sections displayed in the resume preview
//   const sections = [
//     { index: 1, component: <PersonalDetailsPreview />, condition: true },
//     { index: 2, component: <SummaryPreview />, condition: true },
//     { index: 3, component: <ExperiencePreview />, condition: formData?.experience?.length > 0 },
//     { index: 4, component: <EducationalPreview />, condition: formData?.education?.length > 0 },
//     { index: 5, component: <ProjectsPreview />, condition: formData?.projects?.length > 0 },
//     { index: 6, component: <InternshipsPreview />, condition: formData?.internships?.length > 0 },
//     { index: 7, component: <OrganizationsPreview />, condition: formData?.organizations?.length > 0 },
//     { index: 8, component: <AwardsPreview />, condition: formData?.awards?.length > 0 },
//     { index: 9, component: <CertificatesPreview />, condition: formData?.certificates?.length > 0 },
//     { index: 10, component: <SkillsPreview />, condition: formData?.skills?.length > 0 },
//   ];

//   // Show skeleton loader if form data is missing
//   if (!formData || Object.keys(formData).length === 0) {
//     return (
//       <div className="flex items-center justify-center">
//         <div className="w-[210mm] min-h-[297mm] rounded-sm shadow-lg skeleton" />
//       </div>
//     );
//   }

//   /* --------------------------
//      FONT SETTINGS
//   --------------------------- */

//   // Use saved or default font family
//   const fontFamily =
//     formData?.themeFont ||
//     "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

//   // Use saved or default font size (accepts both string or number)
//   const rawFontSize =
//     formData?.fontSize ??
//     formData?.themeFontSize ??
//     "14"; // fallback for older data that used themeFontSize
//   const fontSize =
//     typeof rawFontSize === "number"
//       ? `${rawFontSize}px`
//       : `${String(rawFontSize).replace("px", "")}px`;

//   /* --------------------------
//      RENDER RESUME
//   --------------------------- */

//   return (
//     <div className="flex items-center justify-center">
//       <div
//         className={`${
//           download ? "p-12" : "p-12"
//         } shadow-lg border-t-[20px] bg-white w-[210mm] min-h-[297mm] print:shadow-none`}
//         style={{
//           borderColor: formData?.themeColor || themeColors[0],
//           fontFamily,
//           fontSize,
//           lineHeight: 1.45,
//           color: "#222", // ensures readable text
//           wordBreak: "break-word",
//         }}
//       >
//         {sections.map(
//           ({ index, component, condition }) =>
//             condition && (
//               <div
//                 key={index}
//                 onClick={
//                   isEditMode ? () => setActiveFormIndex(index) : undefined
//                 }
//                 className={interactiveClass}
//               >
//                 {component}
//               </div>
//             )
//         )}
//       </div>
//     </div>
//   );
// };

// export default ResumePreview;

// "use client";

// import React from "react";
// import { useFormContext } from "@/lib/context/FormProvider";
// import PersonalDetailsPreview from "./previews/PersonalDetailsPreview";
// import SkillsPreview from "./previews/SkillsPreview";
// import SummaryPreview from "./previews/SummaryPreview";
// import ExperiencePreview from "./previews/ExperiencePreview";
// import EducationalPreview from "./previews/EducationalPreview";
// import ProjectsPreview from "./previews/ProjectsPreview";
// import InternshipsPreview from "./previews/InternshipsPreview";
// import OrganizationsPreview from "./previews/OrganizationsPreview";
// import AwardsPreview from "./previews/AwardsPreview";
// import CertificatesPreview from "./previews/CertificatesPreview";
// import { themeColors } from "@/lib/utils";
// import { usePathname } from "next/navigation";

// interface ResumePreviewProps {
//   download?: boolean;
// }

// const ResumePreview: React.FC<ResumePreviewProps> = ({ download = false }) => {
//   const { formData, setActiveFormIndex } = useFormContext();
//   const pathname = usePathname();
//   const isEditMode = pathname?.endsWith?.("/edit");
//   const interactiveClass = isEditMode
//     ? "cursor-pointer hover:bg-gray-100 px-2 py-[1px] rounded transition-colors duration-150"
//     : "";

//   // Sections displayed in the resume preview
//   const sections = [
//     { index: 1, component: <PersonalDetailsPreview />, condition: true },
//     { index: 2, component: <SummaryPreview />, condition: true },
//     { index: 3, component: <ExperiencePreview />, condition: formData?.experience?.length > 0 },
//     // Education: pass a prop showCgpa so EducationalPreview can hide/show CGPA
//     {
//       index: 4,
//       component: <EducationalPreview showCgpa={Boolean(formData?.cgpaVerified)} />,
//       condition: formData?.education?.length > 0,
//     },
//     { index: 5, component: <ProjectsPreview />, condition: formData?.projects?.length > 0 },
//     { index: 6, component: <InternshipsPreview />, condition: formData?.internships?.length > 0 },
//     { index: 7, component: <OrganizationsPreview />, condition: formData?.organizations?.length > 0 },
//     { index: 8, component: <AwardsPreview />, condition: formData?.awards?.length > 0 },
//     { index: 9, component: <CertificatesPreview />, condition: formData?.certificates?.length > 0 },
//     { index: 10, component: <SkillsPreview />, condition: formData?.skills?.length > 0 },
//   ];

//   // Show skeleton loader if form data is missing
//   if (!formData || Object.keys(formData).length === 0) {
//     return (
//       <div className="flex items-center justify-center">
//         <div className="w-[210mm] min-h-[297mm] rounded-sm shadow-lg skeleton" />
//       </div>
//     );
//   }

//   /* --------------------------
//      FONT SETTINGS
//   --------------------------- */

//   // Use saved or default font family
//   const fontFamily =
//     formData?.themeFont ||
//     "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

//   // Use saved or default font size (accepts both string or number)
//   const rawFontSize =
//     formData?.fontSize ?? formData?.themeFontSize ?? "14"; // fallback for older data that used themeFontSize
//   const fontSize =
//     typeof rawFontSize === "number" ? `${rawFontSize}px` : `${String(rawFontSize).replace("px", "")}px`;

//   /* --------------------------
//      RENDER RESUME
//   --------------------------- */

//   return (
//     <div className="flex items-center justify-center">
//       <div
//         className={`${
//           download ? "p-12" : "p-12"
//         } shadow-lg border-t-[20px] bg-white w-[210mm] min-h-[297mm] print:shadow-none`}
//         style={{
//           borderColor: formData?.themeColor || themeColors[0],
//           fontFamily,
//           fontSize,
//           lineHeight: 1.45,
//           color: "#222",
//           wordBreak: "break-word",
//         }}
//       >
//         {sections.map(
//           ({ index, component, condition }) =>
//             condition && (
//               <div
//                 key={index}
//                 onClick={isEditMode ? () => setActiveFormIndex(index) : undefined}
//                 className={interactiveClass}
//               >
//                 {component}
//               </div>
//             )
//         )}
//       </div>
//     </div>
//   );
// };

// export default ResumePreview;



"use client";

import React from "react";
import { useFormContext } from "@/lib/context/FormProvider";
import PersonalDetailsPreview from "./previews/PersonalDetailsPreview";
import SkillsPreview from "./previews/SkillsPreview";
import SummaryPreview from "./previews/SummaryPreview";
import ExperiencePreview from "./previews/ExperiencePreview";
import EducationalPreview from "./previews/EducationalPreview";
import ProjectsPreview from "./previews/ProjectsPreview";
import InternshipsPreview from "./previews/InternshipsPreview";
import OrganizationsPreview from "./previews/OrganizationsPreview";
import AwardsPreview from "./previews/AwardsPreview";
import CertificatesPreview from "./previews/CertificatesPreview";
import { themeColors } from "@/lib/utils";
import { usePathname } from "next/navigation";

interface ResumePreviewProps {
  download?: boolean;
}

type SectionItem = {
  index: number;
  component: React.ComponentType<any>; // store component reference, not a JSX element
  props?: Record<string, any>;
  condition: boolean;
};

const ResumePreview: React.FC<ResumePreviewProps> = ({ download = false }) => {
  const { formData, setActiveFormIndex } = useFormContext();
  const pathname = usePathname();
  const isEditMode = pathname?.endsWith?.("/edit");
  const interactiveClass = isEditMode
    ? "cursor-pointer hover:bg-gray-100 px-2 py-[1px] rounded transition-colors duration-150"
    : "";

  // Show skeleton loader if form data is missing
  if (!formData || Object.keys(formData).length === 0) {
    return (
      <div className="flex items-center justify-center">
        <div className="w-[210mm] min-h-[297mm] rounded-sm shadow-lg skeleton" />
      </div>
    );
  }

  // Build sections using component references and pass props at render time.
  const sections: SectionItem[] = [
    { index: 1, component: PersonalDetailsPreview, condition: true },
    { index: 2, component: SummaryPreview, condition: true },
    { index: 3, component: ExperiencePreview, condition: (formData?.experience?.length ?? 0) > 0 },
    {
      index: 4,
      component: EducationalPreview,
      // pass showCgpa prop (boolean) to EducationalPreview
      props: {
        showCgpa: Boolean(formData?.cgpaVerified),
        verifiedCgpa: formData?.cgpa,
        verifiedIndex:
          typeof formData?.cgpaVerifiedIndex === "number"
            ? formData.cgpaVerifiedIndex
            : null,
      },
      condition: (formData?.education?.length ?? 0) > 0,
    },
    { index: 5, component: ProjectsPreview, condition: (formData?.projects?.length ?? 0) > 0 },
    { index: 6, component: InternshipsPreview, condition: (formData?.internships?.length ?? 0) > 0 },
    { index: 7, component: OrganizationsPreview, condition: (formData?.organizations?.length ?? 0) > 0 },
    { index: 8, component: AwardsPreview, condition: (formData?.awards?.length ?? 0) > 0 },
    { index: 9, component: CertificatesPreview, condition: (formData?.certificates?.length ?? 0) > 0 },
    { index: 10, component: SkillsPreview, condition: (formData?.skills?.length ?? 0) > 0 },
  ];

  /* --------------------------
     FONT SETTINGS
  --------------------------- */

  // Use saved or default font family
  const fontFamily =
    formData?.themeFont ||
    "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

  // Use saved or default font size (accepts both string or number)
  const rawFontSize =
    formData?.fontSize ?? formData?.themeFontSize ?? "14"; // fallback for older data that used themeFontSize
  const fontSize =
    typeof rawFontSize === "number" ? `${rawFontSize}px` : `${String(rawFontSize).replace("px", "")}px`;

  /* --------------------------
     RENDER RESUME
  --------------------------- */

  return (
    <div className="flex items-center justify-center">
      <div
        className={`${
          download ? "p-12" : "p-12"
        } shadow-lg border-t-[20px] bg-white w-[210mm] min-h-[297mm] print:shadow-none`}
        style={{
          borderColor: formData?.themeColor || themeColors[0],
          fontFamily,
          fontSize,
          lineHeight: 1.45,
          color: "#222",
          wordBreak: "break-word",
        }}
      >
        {sections.map(({ index, component, props, condition }) =>
          condition ? (
            <div
              key={index}
              onClick={isEditMode ? () => setActiveFormIndex(index) : undefined}
              className={interactiveClass}
            >
              {React.createElement(component as React.ComponentType<any>, { ...props })}
            </div>
          ) : null
        )}
      </div>
    </div>
  );
};

export default ResumePreview;
