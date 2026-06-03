// "use client";

// import React from "react";
// import { Button } from "../../ui/button";
// import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
// import { redirect } from "next/navigation";
// import { useRouter } from "next-nprogress-bar";
// import PersonalDetailsForm from "./forms/PersonalDetailsForm";
// import SummaryForm from "./forms/SummaryForm";
// import ExperienceForm from "./forms/ExperienceForm";
// import EducationForm from "./forms/EducationForm";
// import SkillsForm from "./forms/SkillsForm";
// import ThemeColor from "@/components/layout/ThemeColor";
// import { useToast } from "@/components/ui/use-toast";
// import { useFormContext } from "@/lib/context/FormProvider";
// import {
//   addEducationToResume,
//   addExperienceToResume,
//   addSkillToResume,
//   updateResume,
// } from "@/lib/actions/resume.actions";

// const ResumeEditForm = ({
//   params,
//   userId,
// }: {
//   params: { id: string };
//   userId: string | undefined;
// }) => {
//   if (!userId) {
//     return null;
//   }

//   const router = useRouter();
//   const { toast } = useToast();
//   const { formData, activeFormIndex, setActiveFormIndex } = useFormContext();
//   const [isLoading, setIsLoading] = React.useState(false);

//   return (
//     <div className="flex flex-col gap-5">
//       <div className="flex justify-between">
//         <ThemeColor params={params} />
//         <div className="flex gap-2">
//           {activeFormIndex > 1 && (
//             <Button
//               className="flex gap-2 bg-primary-700 hover:bg-primary-800 text-white"
//               size="sm"
//               onClick={() => setActiveFormIndex(activeFormIndex - 1)}
//             >
//               <ArrowLeft /> Prev
//             </Button>
//           )}
//           <Button
//             className="flex gap-2 bg-primary-700 hover:bg-primary-800 text-white"
//             size="sm"
//             disabled={isLoading}
//             onClick={async () => {
//               if (activeFormIndex !== 5) {
//                 setActiveFormIndex(activeFormIndex + 1);
//               } else {
//                 setIsLoading(true);

//                 const updates = {
//                   firstName: formData?.firstName,
//                   lastName: formData?.lastName,
//                   jobTitle: formData?.jobTitle,
//                   address: formData?.address,
//                   phone: formData?.phone,
//                   email: formData?.email,
//                   summary: formData?.summary,
//                   experience: formData?.experience,
//                   education: formData?.education,
//                   skills: formData?.skills,
//                 };

//                 const updateResult = await updateResume({
//                   resumeId: params.id,
//                   updates: {
//                     firstName: updates.firstName,
//                     lastName: updates.lastName,
//                     jobTitle: updates.jobTitle,
//                     address: updates.address,
//                     phone: updates.phone,
//                     email: updates.email,
//                     summary: updates.summary,
//                   },
//                 });

//                 const experienceResult = await addExperienceToResume(
//                   params.id,
//                   updates.experience
//                 );

//                 const educationResult = await addEducationToResume(
//                   params.id,
//                   updates.education
//                 );

//                 const skillsResult = await addSkillToResume(
//                   params.id,
//                   updates.skills
//                 );

//                 setIsLoading(false);

//                 if (
//                   updateResult.success &&
//                   experienceResult.success &&
//                   educationResult.success &&
//                   skillsResult.success
//                 ) {
//                   router.push("/my-resume/" + params.id + "/view");
//                 } else {
//                   toast({
//                     title: "Uh Oh! Something went wrong.",
//                     description:
//                       updateResult?.error ||
//                       experienceResult?.error ||
//                       educationResult?.error ||
//                       skillsResult?.error,
//                     variant: "destructive",
//                     className: "bg-white",
//                   });
//                 }
//               }
//             }}
//           >
//             {activeFormIndex === 5 ? (
//               <>
//                 {isLoading ? (
//                   <>
//                     Finishing <Loader2 className="size-5 animate-spin" />
//                   </>
//                 ) : (
//                   <>
//                     Finish <CheckCircle2 className="size-5" />
//                   </>
//                 )}
//               </>
//             ) : (
//               <>
//                 Next <ArrowRight />
//               </>
//             )}
//           </Button>
//         </div>
//       </div>
//       {activeFormIndex === 1 ? (
//         <PersonalDetailsForm params={params} />
//       ) : activeFormIndex === 2 ? (
//         <SummaryForm params={params} />
//       ) : activeFormIndex === 3 ? (
//         <ExperienceForm params={params} />
//       ) : activeFormIndex === 4 ? (
//         <EducationForm params={params} />
//       ) : activeFormIndex === 5 ? (
//         <SkillsForm params={params} />
//       ) : activeFormIndex === 6 ? (
//         redirect("/my-resume/" + params.id + "/view")
//       ) : null}
//     </div>
//   );
// };

// export default ResumeEditForm;
"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useRouter } from "next-nprogress-bar";
import PersonalDetailsForm from "./forms/PersonalDetailsForm";
import SummaryForm from "./forms/SummaryForm";
import ExperienceForm from "./forms/ExperienceForm";
import EducationForm from "./forms/EducationForm";
import SkillsForm from "./forms/SkillsForm";
import ProjectsForm from "./forms/ProjectsForm";
import InternshipsForm from "./forms/InternshipsForm";
import OrganizationsForm from "./forms/OrganizationsForm";
import AwardsForm from "./forms/AwardsForm";
import CertificatesForm from "./forms/CertificatesForm";
import ThemeColor from "@/components/layout/ThemeColor";
import FontSelector from "@/components/layout/FontSelector";
import { useToast } from "@/components/ui/use-toast";
import { useFormContext } from "@/lib/context/FormProvider";
import {
  addEducationToResume,
  addExperienceToResume,
  addSkillToResume,
  updateResume,
  addProjectsToResume,
  addInternshipsToResume,
  addCertificatesToResume,
  addAwardsToResume,
  addOrganizationsToResume,
} from "@/lib/actions/resume.actions";
import React from "react";

const ResumeEditForm = ({
  params,
  userId,
}: {
  params: { id: string };
  userId: string | undefined;
}) => {
  if (!userId) {
    return null;
  }

  const router = useRouter();
  const { toast } = useToast();
  const { formData, activeFormIndex, setActiveFormIndex } = useFormContext();
  const [isLoading, setIsLoading] = React.useState(false);

  /* Steps:
     1 - Personal
     2 - Summary
     3 - Experience
     4 - Education
     5 - Projects
     6 - Internships
     7 - Organizations
     8 - Achievements/Awards
     9 - Certificates
     10 - Skills (Finish)
  */
  const lastIndex = 10;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between">
        <div className="flex gap-3 items-center">
          <ThemeColor params={params} />
          <FontSelector params={params} />
        </div>

        <div className="flex gap-2">
          {activeFormIndex > 1 && (
            <Button size="sm" onClick={() => setActiveFormIndex(activeFormIndex - 1)}>
              <ArrowLeft /> Prev
            </Button>
          )}

          <Button
            size="sm"
            disabled={isLoading}
            onClick={async () => {
              if (activeFormIndex !== lastIndex) {
                setActiveFormIndex(Math.min(activeFormIndex + 1, lastIndex));
                return;
              }

              // finish: persist all top-level updates and sections
              setIsLoading(true);
              try {
                const updates = {
                  firstName: formData?.firstName,
                  lastName: formData?.lastName,
                  jobTitle: formData?.jobTitle,
                  address: formData?.address,
                  phone: formData?.phone,
                  email: formData?.email,
                  summary: formData?.summary,
                  cgpaVerified: formData?.cgpaVerified ?? false,
  cgpa: formData?.cgpa ?? "",
  cgpaVerifiedIndex:
    typeof formData?.cgpaVerifiedIndex === "number"
      ? formData.cgpaVerifiedIndex
      : null,
                };

                const updateResult = await updateResume({
                  resumeId: params.id,
                  updates,
                });

                const experienceResult = await addExperienceToResume(params.id, formData?.experience || []);
                const educationResult = await addEducationToResume(params.id, formData?.education || []);
                const projectsResult = await addProjectsToResume(params.id, formData?.projects || []);
                const internshipsResult = await addInternshipsToResume(params.id, formData?.internships || []);
                const organizationsResult = await addOrganizationsToResume(params.id, formData?.organizations || []);
                const awardsResult = await addAwardsToResume(params.id, formData?.awards || []);
                const certificatesResult = await addCertificatesToResume(params.id, formData?.certificates || []);
                const skillsResult = await addSkillToResume(params.id, formData?.skills || []);

                setIsLoading(false);

                if (
                  updateResult.success &&
                  experienceResult.success &&
                  educationResult.success &&
                  projectsResult.success &&
                  internshipsResult.success &&
                  organizationsResult.success &&
                  awardsResult.success &&
                  certificatesResult.success &&
                  skillsResult.success
                ) {
                  router.push("/my-resume/" + params.id + "/view");
                } else {
                  toast({
                    title: "Uh Oh! Something went wrong.",
                    description:
                      updateResult?.error ||
                      experienceResult?.error ||
                      educationResult?.error ||
                      projectsResult?.error ||
                      internshipsResult?.error ||
                      organizationsResult?.error ||
                      awardsResult?.error ||
                      certificatesResult?.error ||
                      skillsResult?.error,
                    variant: "destructive",
                    className: "bg-white",
                  });
                }
              } catch (err: any) {
                setIsLoading(false);
                toast({ title: "Error", description: err?.message ?? "Something went wrong", variant: "destructive" });
              }
            }}
          >
            {activeFormIndex === lastIndex ? (
              <>
                {isLoading ? (
                  <>
                    Finishing <Loader2 className="size-5 animate-spin" />
                  </>
                ) : (
                  <>
                    Finish <CheckCircle2 className="size-5" />
                  </>
                )}
              </>
            ) : (
              <>
                Next <ArrowRight />
              </>
            )}
          </Button>
        </div>
      </div>

      {activeFormIndex === 1 ? (
        <PersonalDetailsForm params={params} />
      ) : activeFormIndex === 2 ? (
        <SummaryForm params={params} />
      ) : activeFormIndex === 3 ? (
        <ExperienceForm params={params} />
      ) : activeFormIndex === 4 ? (
        <EducationForm params={params} />
      ) : activeFormIndex === 5 ? (
        <ProjectsForm params={params} />
      ) : activeFormIndex === 6 ? (
        <InternshipsForm params={params} />
      ) : activeFormIndex === 7 ? (
        <OrganizationsForm params={params} />
      ) : activeFormIndex === 8 ? (
        <AwardsForm params={params} />
      ) : activeFormIndex === 9 ? (
        <CertificatesForm params={params} />
      ) : activeFormIndex === 10 ? (
        <SkillsForm params={params} />
      ) : null}
    </div>
  );
};

export default ResumeEditForm;
