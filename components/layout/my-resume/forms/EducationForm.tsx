// "use client";

// import { Button } from "@/components/ui/button";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { useToast } from "@/components/ui/use-toast";
// import { generateEducationDescription } from "@/lib/actions/gemini.actions";
// import { addEducationToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { educationFields } from "@/lib/fields";
// import { EducationValidationSchema } from "@/lib/validations/resume";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useEffect, useRef, useState } from "react";
// import { useFieldArray, useForm } from "react-hook-form";
// import { z } from "zod";

// type EducationFormValues = z.infer<typeof EducationValidationSchema>;
// // typed utils for safe indexing
// type EducationEntry = EducationFormValues["education"][number];
// type EducationKey = keyof EducationEntry;

// const EducationForm = ({ params }: { params: { id: string } }) => {
//   const listRef = useRef<HTMLDivElement | null>(null);
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();

//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [aiGeneratedDescriptionList, setAiGeneratedDescriptionList] = useState<any[]>([]);
//   const [currentAiIndex, setCurrentAiIndex] = useState(0);

//   const [cgpaVerifyStatus, setCgpaVerifyStatus] = useState<
//     ("idle" | "verifying" | "verified" | "invalid")[]
//   >([]);
//   const [cgpaVerifyMessage, setCgpaVerifyMessage] = useState<string[]>([]);

//   const form = useForm<EducationFormValues>({
//     resolver: zodResolver(EducationValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       education:
//         formData?.education?.length > 0
//           ? formData.education.map((e: any) => ({
//               universityName: e.universityName ?? "",
//               degree: e.degree ?? "",
//               major: e.major ?? "",
//               startDate: e.startDate ?? "",
//               endDate: e.endDate ?? "",
//               description: e.description ?? "",
//               cgpa: e.cgpa ?? "",
//               usn: e.usn ?? "",
//             }))
//           : [
//               {
//                 universityName: "",
//                 degree: "",
//                 major: "",
//                 startDate: "",
//                 endDate: "",
//                 description: "",
//                 cgpa: "",
//                 usn: "",
//               },
//             ],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({
//     control: form.control,
//     name: "education",
//   });

//   // sync verification arrays with field count
//   useEffect(() => {
//     setCgpaVerifyStatus((prev) => {
//       const copy = [...prev];
//       while (copy.length < fields.length) copy.push("idle");
//       while (copy.length > fields.length) copy.pop();
//       return copy;
//     });
//     setCgpaVerifyMessage((prev) => {
//       const copy = [...prev];
//       while (copy.length < fields.length) copy.push("");
//       while (copy.length > fields.length) copy.pop();
//       return copy;
//     });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [fields.length]);

//   const handleChange = (
//     index: number,
//     event:
//       | React.ChangeEvent<HTMLInputElement>
//       | React.ChangeEvent<HTMLTextAreaElement>
//       | { target: { name: string; value: string } }
//   ) => {
//     const { name, value } = event.target;
//     const newEntries = form.getValues("education").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({
//       target: { name: "education", value: newEntries },
//     });

//     if (name === "cgpa" || name === "usn") {
//       setCgpaVerifyStatus((s) => {
//         const c = [...s];
//         c[index] = "idle";
//         return c;
//       });
//       setCgpaVerifyMessage((s) => {
//         const c = [...s];
//         c[index] = "";
//         return c;
//       });
//     }
//   };

//   const AddNewEducation = () => {
//     const newEntry: EducationEntry = {
//       universityName: "",
//       degree: "",
//       major: "",
//       startDate: "",
//       endDate: "",
//       description: "",
//       cgpa: "",
//       usn: "",
//     } as any;
//     append(newEntry as any);
//     handleInputChange({
//       target: { name: "education", value: form.getValues("education").concat([newEntry]) },
//     });
//   };

//   const RemoveEducation = (index: number) => {
//     remove(index);
//     const newEntries = form.getValues("education");
//     if (currentAiIndex >= newEntries.length) {
//       setCurrentAiIndex(newEntries.length - 1 >= 0 ? newEntries.length - 1 : 0);
//     }
//     setCgpaVerifyStatus((s) => {
//       const c = [...s];
//       if (index < c.length) c.splice(index, 1);
//       return c;
//     });
//     setCgpaVerifyMessage((s) => {
//       const c = [...s];
//       if (index < c.length) c.splice(index, 1);
//       return c;
//     });
//     handleInputChange({ target: { name: "education", value: newEntries } });
//   };

//   const generateEducationDescriptionFromAI = async (index: number) => {
//     const education = form.getValues("education")[index];
//     if (!education.universityName || !education.degree || !education.major) {
//       toast({
//         title: "Uh Oh! Something went wrong.",
//         description:
//           "Please enter the name of institute, degree and major to generate description.",
//         variant: "destructive",
//       });
//       return;
//     }

//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const result = await generateEducationDescription(
//         `${education.universityName} on ${education.degree} in ${education.major}`
//       );
//       setAiGeneratedDescriptionList(result || []);
//       setTimeout(() => {
//         listRef?.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
//       }, 100);
//     } catch (err: any) {
//       toast({ title: "AI generation error", description: err?.message ?? "Failed to generate description", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//     }
//   };

//   async function verifyCgpaWithCollege(index: number) {
//     const entry = form.getValues("education")[index] ?? ({} as any);
//     const usn = String((entry as any).usn || "").trim().toUpperCase();
//     const cgpa = (entry as any).cgpa;

//     if (!usn) {
//       toast({ title: "Enter USN", description: "Please enter your USN for verification", variant: "destructive" });
//       return;
//     }
//     if ((cgpa === undefined || cgpa === null || String(cgpa).trim() === "") && cgpa !== 0) {
//       toast({ title: "Enter CGPA", description: "Please enter CGPA for verification", variant: "destructive" });
//       return;
//     }

//     setCgpaVerifyStatus((s) => {
//       const c = [...s];
//       c[index] = "verifying";
//       return c;
//     });
//     setCgpaVerifyMessage((s) => {
//       const c = [...s];
//       c[index] = "";
//       return c;
//     });

//     try {
//       const res = await fetch("/api/verify-cgpa", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ usn, cgpa }),
//       });
//       const json = await res.json();

//       if (res.ok && json.valid) {
//         setCgpaVerifyStatus((s) => {
//           const c = [...s];
//           c[index] = "verified";
//           return c;
//         });
//         setCgpaVerifyMessage((s) => {
//           const c = [...s];
//           c[index] = `Verified — official CGPA: ${json.officialCgpa}`;
//           return c;
//         });

//         form.setValue(`education.${index}.cgpa`, String(json.officialCgpa), { shouldValidate: true });
//         handleInputChange({ target: { name: "education", value: form.getValues("education") } });

//         toast({ title: "CGPA verified", description: "CGPA validated against college records." });
//       } else {
//         setCgpaVerifyStatus((s) => {
//           const c = [...s];
//           c[index] = "invalid";
//           return c;
//         });
//         setCgpaVerifyMessage((s) => {
//           const c = [...s];
//           c[index] = json.message || "Verification failed";
//           return c;
//         });
//         toast({ title: "Verification failed", description: json.message || "CGPA mismatch", variant: "destructive" });
//       }
//     } catch (err: any) {
//       setCgpaVerifyStatus((s) => {
//         const c = [...s];
//         c[index] = "invalid";
//         return c;
//       });
//       setCgpaVerifyMessage((s) => {
//         const c = [...s];
//         c[index] = err?.message ?? "Verification error";
//         return c;
//       });
//       toast({ title: "Verification error", description: err?.message ?? "Something went wrong", variant: "destructive" });
//     }
//   }

//   const onSave = async (data: EducationFormValues) => {
//     // If cgpa exists and is non-empty, ensure verified
//     for (let i = 0; i < data.education.length; i++) {
//       const cg = (data.education as any)[i]?.cgpa;
//       if (cg !== undefined && cg !== null && String(cg).trim() !== "" && cgpaVerifyStatus[i] !== "verified") {
//         toast({
//           title: "Unverified CGPA",
//           description: `Please verify CGPA for entry ${i + 1} before saving.`,
//           variant: "destructive",
//         });
//         return;
//       }
//     }

//     setIsLoading(true);
//     try {
//       const educationForResume = data.education.map((entry: any) => {
//         const { usn, ...rest } = entry;
//         return rest;
//       });

//       const result = await addEducationToResume(params.id, educationForResume);
//       if (result.success) {
//         toast({ title: "Information saved.", description: "Educational details updated successfully." });
//         handleInputChange({ target: { name: "education", value: data.education } });
//       } else {
//         toast({ title: "Uh Oh! Something went wrong.", description: result?.error, variant: "destructive" });
//       }
//     } catch (err: any) {
//       toast({ title: "Error", description: err?.message ?? "Something went wrong", variant: "destructive" });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div>
//       <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//         <h2 className="text-lg font-semibold leading-none tracking-tight">Education</h2>
//         <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Add your educational details</p>

//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//             {fields.map((item, index) => {
//               // typed error object for this entry (safe indexing)
//               const entryErrors = (form.formState.errors.education?.[index] ?? undefined) as
//                 | Partial<Record<EducationKey, any>>
//                 | undefined;

//               return (
//                 <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//                   {educationFields.map((config) => (
//                     <FormField
//                       key={String(config.name)}
//                       control={form.control}
//                       name={`education.${index}.${String(config.name)}` as any} // <<< cast to any to satisfy RHF types
//                       render={({ field }) => (
//                         <FormItem className={config.colSpan || ""}>
//                           {config.type === "textarea" ? (
//                             <div className="flex justify-between items-end">
//                               <FormLabel className="text-slate-700 font-semibold text-md">{config.label}:</FormLabel>
//                               <Button
//                                 variant="outline"
//                                 onClick={() => generateEducationDescriptionFromAI(index)}
//                                 type="button"
//                                 size="sm"
//                                 className="border-primary text-primary flex gap-2"
//                                 disabled={isAiLoading}
//                               >
//                                 {isAiLoading && currentAiIndex === index ? (
//                                   <Loader2 size={16} className="animate-spin" />
//                                 ) : (
//                                   <Brain className="h-4 w-4" />
//                                 )}{" "}
//                                 Generate from AI
//                               </Button>
//                             </div>
//                           ) : (
//                             <FormLabel className="text-slate-700 font-semibold text-md">{config.label}:</FormLabel>
//                           )}

//                           <FormControl>
//                             {config.type === "textarea" ? (
//                               <Textarea
//                                 {...field}
//                                 value={String(field.value ?? "")}
//                                 onChange={(e) => {
//                                   field.onChange(e);
//                                   handleChange(index, e);
//                                 }}
//                                 className={`no-focus ${entryErrors && entryErrors[config.name as EducationKey] ? "error" : ""}`}
//                                 rows={6}
//                               />
//                             ) : config.name === "cgpa" ? (
//                               <div className="flex items-center gap-2">
//                                 <Input
//                                   type="text"
//                                   {...field}
//                                   value={String(field.value ?? "")}
//                                   onChange={(e) => {
//                                     field.onChange(e);
//                                     handleChange(index, e);
//                                   }}
//                                   className={`no-focus ${entryErrors && entryErrors[config.name as EducationKey] ? "error" : ""}`}
//                                   placeholder="e.g. 8.25"
//                                 />
//                                 <Button
//                                   size="sm"
//                                   type="button"
//                                   onClick={() => verifyCgpaWithCollege(index)}
//                                   disabled={cgpaVerifyStatus[index] === "verifying" || isAiLoading}
//                                   variant="outline"
//                                   className="whitespace-nowrap"
//                                 >
//                                   {cgpaVerifyStatus[index] === "verifying" ? (
//                                     <Loader2 size={14} className="animate-spin" />
//                                   ) : cgpaVerifyStatus[index] === "verified" ? (
//                                     "Verified ✓"
//                                   ) : cgpaVerifyStatus[index] === "invalid" ? (
//                                     "Invalid ✕"
//                                   ) : (
//                                     "Verify"
//                                   )}
//                                 </Button>
//                               </div>
//                             ) : (
//                               <Input
//                                   type={config.type}
//                               {...field}
//                               value={field.value as string}
//                                 onChange={(e) => {
//                                   field.onChange(e);
//                                   handleChange(index, e);
//                                 }}
//                                 className={`no-focus ${entryErrors && entryErrors[config.name as EducationKey] ? "error" : ""}`}
//                               />
//                             )}
//                           </FormControl>
//                           <FormMessage />
//                         </FormItem>
//                       )}
//                     />
//                   ))}

//                   <div className="col-span-2">
//                     {cgpaVerifyMessage[index] && (
//                       <p className={`text-sm mt-2 ${cgpaVerifyStatus[index] === "verified" ? "text-green-600" : "text-red-600"}`}>
//                         {cgpaVerifyMessage[index]}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               );
//             })}

//             <div className="mt-3 flex gap-2 justify-between">
//               <div className="flex gap-2">
//                 <Button variant="outline" onClick={AddNewEducation} className="text-primary" type="button">
//                   <Plus className="size-4 mr-2" /> Add More
//                 </Button>
//                 <Button variant="outline" onClick={() => RemoveEducation(fields.length - 1)} className="text-primary" type="button">
//                   <Minus className="size-4 mr-2" /> Remove
//                 </Button>
//               </div>

//               <Button type="submit" disabled={isLoading || !form.formState.isValid} className="bg-primary-700 hover:bg-primary-800 text-white">
//                 {isLoading ? (
//                   <>
//                     <Loader2 size={20} className="animate-spin" /> &nbsp; Saving
//                   </>
//                 ) : (
//                   "Save"
//                 )}
//               </Button>
//             </div>
//           </form>
//         </Form>
//       </div>

//       {aiGeneratedDescriptionList.length > 0 && (
//         <div className="my-5" ref={listRef}>
//           <h2 className="font-bold text-lg">Suggestions</h2>
//           {aiGeneratedDescriptionList.map((item: any, idx: number) => (
//             <div
//               key={idx}
//               onClick={() => {
//                 form.setValue(`education.${currentAiIndex}.description`, item?.description, { shouldValidate: true });
//                 handleInputChange({ target: { name: "education", value: form.getValues("education") } });
//               }}
//               className="p-5 shadow-lg my-4 rounded-lg border-t-2 cursor-pointer"
//             >
//               <h2 className="font-semibold my-1 text-primary text-gray-800">Level: {item?.activity_level}</h2>
//               <p className="text-justify text-gray-600">{item?.description}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default EducationForm;



// // app/components/resume/EducationForm.tsx
// "use client";

// import { Button } from "@/components/ui/button";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { useToast } from "@/components/ui/use-toast";
// import { generateEducationDescription } from "@/lib/actions/gemini.actions";
// import { addEducationToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { educationFields } from "@/lib/fields";
// import { EducationValidationSchema } from "@/lib/validations/resume";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useEffect, useRef, useState } from "react";
// import { useFieldArray, useForm } from "react-hook-form";
// import { z } from "zod";

// type EducationFormValues = z.infer<typeof EducationValidationSchema>;
// // typed utils for safe indexing
// type EducationEntry = EducationFormValues["education"][number];
// type EducationKey = keyof EducationEntry;

// const EducationForm = ({ params }: { params: { id: string } }) => {
//   const listRef = useRef<HTMLDivElement | null>(null);
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();

//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [aiGeneratedDescriptionList, setAiGeneratedDescriptionList] = useState<any[]>([]);
//   const [currentAiIndex, setCurrentAiIndex] = useState(0);

//   const [cgpaVerifyStatus, setCgpaVerifyStatus] = useState<
//     ("idle" | "verifying" | "verified" | "invalid")[]
//   >([]);
//   const [cgpaVerifyMessage, setCgpaVerifyMessage] = useState<string[]>([]);

//   const form = useForm<EducationFormValues>({
//     resolver: zodResolver(EducationValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       education:
//         formData?.education?.length > 0
//           ? formData.education.map((e: any) => ({
//               universityName: e.universityName ?? "",
//               degree: e.degree ?? "",
//               major: e.major ?? "",
//               startDate: e.startDate ?? "",
//               endDate: e.endDate ?? "",
//               description: e.description ?? "",
//               cgpa: e.cgpa ?? "",
//               usn: e.usn ?? "",
//             }))
//           : [
//               {
//                 universityName: "",
//                 degree: "",
//                 major: "",
//                 startDate: "",
//                 endDate: "",
//                 description: "",
//                 cgpa: "",
//                 usn: "",
//               },
//             ],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({
//     control: form.control,
//     name: "education",
//   });

//   // sync verification arrays with field count
//   useEffect(() => {
//     setCgpaVerifyStatus((prev) => {
//       const copy = [...prev];
//       while (copy.length < fields.length) copy.push("idle");
//       while (copy.length > fields.length) copy.pop();
//       return copy;
//     });
//     setCgpaVerifyMessage((prev) => {
//       const copy = [...prev];
//       while (copy.length < fields.length) copy.push("");
//       while (copy.length > fields.length) copy.pop();
//       return copy;
//     });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [fields.length]);

//   const handleChange = (
//     index: number,
//     event:
//       | React.ChangeEvent<HTMLInputElement>
//       | React.ChangeEvent<HTMLTextAreaElement>
//       | { target: { name: string; value: string } }
//   ) => {
//     const { name, value } = event.target;
//     const newEntries = form.getValues("education").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({
//       target: { name: "education", value: newEntries },
//     });

//     if (name === "cgpa" || name === "usn") {
//       setCgpaVerifyStatus((s) => {
//         const c = [...s];
//         c[index] = "idle";
//         return c;
//       });
//       setCgpaVerifyMessage((s) => {
//         const c = [...s];
//         c[index] = "";
//         return c;
//       });
//     }
//   };

//   const AddNewEducation = () => {
//     const newEntry: EducationEntry = {
//       universityName: "",
//       degree: "",
//       major: "",
//       startDate: "",
//       endDate: "",
//       description: "",
//       cgpa: "",
//       usn: "",
//     } as any;
//     append(newEntry as any);
//     handleInputChange({
//       target: { name: "education", value: form.getValues("education").concat([newEntry]) },
//     });
//   };

//   const RemoveEducation = (index: number) => {
//     remove(index);
//     const newEntries = form.getValues("education");
//     if (currentAiIndex >= newEntries.length) {
//       setCurrentAiIndex(newEntries.length - 1 >= 0 ? newEntries.length - 1 : 0);
//     }
//     setCgpaVerifyStatus((s) => {
//       const c = [...s];
//       if (index < c.length) c.splice(index, 1);
//       return c;
//     });
//     setCgpaVerifyMessage((s) => {
//       const c = [...s];
//       if (index < c.length) c.splice(index, 1);
//       return c;
//     });
//     handleInputChange({ target: { name: "education", value: newEntries } });
//   };

//   const generateEducationDescriptionFromAI = async (index: number) => {
//     const education = form.getValues("education")[index];
//     if (!education.universityName || !education.degree || !education.major) {
//       toast({
//         title: "Uh Oh! Something went wrong.",
//         description:
//           "Please enter the name of institute, degree and major to generate description.",
//         variant: "destructive",
//       });
//       return;
//     }

//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const result = await generateEducationDescription(
//         `${education.universityName} on ${education.degree} in ${education.major}`
//       );
//       setAiGeneratedDescriptionList(result || []);
//       setTimeout(() => {
//         listRef?.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
//       }, 100);
//     } catch (err: any) {
//       toast({ title: "AI generation error", description: err?.message ?? "Failed to generate description", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//     }
//   };

//   // ---------- VERIFIED FUNCTION (integrated) ----------
//   async function verifyCgpaWithCollege(index: number) {
//     const entry = form.getValues("education")[index] ?? ({} as any);
//     const usn = String((entry as any).usn || "").trim().toUpperCase();
//     const cgpa = (entry as any).cgpa;

//     // Try to obtain user's name from global formData / profile fields
//     const fullName =
//       (formData && (formData.fullName || formData.name || (formData.firstName && formData.lastName && `${formData.firstName} ${formData.lastName}`))) ||
//       (entry as any).name || // fallback: if user has name in this entry (unlikely)
//       "";

//     if (!fullName || String(fullName).trim() === "") {
//       toast({
//         title: "Full name required",
//         description: "Please set your full name in your profile (or enter it in the Education form) before verification.",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!usn) {
//       toast({ title: "Enter USN", description: "Please enter your USN for verification", variant: "destructive" });
//       return;
//     }
//     if ((cgpa === undefined || cgpa === null || String(cgpa).trim() === "") && cgpa !== 0) {
//       toast({ title: "Enter CGPA", description: "Please enter CGPA for verification", variant: "destructive" });
//       return;
//     }

//     setCgpaVerifyStatus((s) => {
//       const c = [...s];
//       c[index] = "verifying";
//       return c;
//     });
//     setCgpaVerifyMessage((s) => {
//       const c = [...s];
//       c[index] = "";
//       return c;
//     });

//     try {
//       const res = await fetch("/api/verify-cgpa", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ usn, cgpa, name: fullName }),
//       });
//       const json = await res.json();

//       if (res.ok && json.valid) {
//         setCgpaVerifyStatus((s) => {
//           const c = [...s];
//           c[index] = "verified";
//           return c;
//         });
//         setCgpaVerifyMessage((s) => {
//           const c = [...s];
//           c[index] = `Verified — official CGPA: ${json.officialCgpa}`;
//           return c;
//         });

//         form.setValue(`education.${index}.cgpa`, String(json.officialCgpa), { shouldValidate: true });
//         handleInputChange({ target: { name: "education", value: form.getValues("education") } });

//         toast({ title: "CGPA verified", description: "CGPA validated against college records." });
//       } else {
//         // server may return friendly message: student not found, name mismatch, cgpa mismatch
//         setCgpaVerifyStatus((s) => {
//           const c = [...s];
//           c[index] = "invalid";
//           return c;
//         });
//         const msg = json?.message || "Verification failed";
//         setCgpaVerifyMessage((s) => {
//           const c = [...s];
//           c[index] = msg;
//           return c;
//         });
//         toast({ title: "Verification failed", description: msg, variant: "destructive" });
//       }
//     } catch (err: any) {
//       setCgpaVerifyStatus((s) => {
//         const c = [...s];
//         c[index] = "invalid";
//         return c;
//       });
//       setCgpaVerifyMessage((s) => {
//         const c = [...s];
//         c[index] = err?.message ?? "Verification error";
//         return c;
//       });
//       toast({ title: "Verification error", description: err?.message ?? "Something went wrong", variant: "destructive" });
//     }
//   }
//   // -------------------------------------------------------

//   const onSave = async (data: EducationFormValues) => {
//     // If cgpa exists and is non-empty, ensure verified
//     for (let i = 0; i < data.education.length; i++) {
//       const cg = (data.education as any)[i]?.cgpa;
//       if (cg !== undefined && cg !== null && String(cg).trim() !== "" && cgpaVerifyStatus[i] !== "verified") {
//         toast({
//           title: "Unverified CGPA",
//           description: `Please verify CGPA for entry ${i + 1} before saving.`,
//           variant: "destructive",
//         });
//         return;
//       }
//     }

//     setIsLoading(true);
//     try {
//       const educationForResume = data.education.map((entry: any) => {
//         const { usn, ...rest } = entry;
//         return rest;
//       });

//       const result = await addEducationToResume(params.id, educationForResume);
//       if (result.success) {
//         toast({ title: "Information saved.", description: "Educational details updated successfully." });
//         handleInputChange({ target: { name: "education", value: data.education } });
//       } else {
//         toast({ title: "Uh Oh! Something went wrong.", description: result?.error, variant: "destructive" });
//       }
//     } catch (err: any) {
//       toast({ title: "Error", description: err?.message ?? "Something went wrong", variant: "destructive" });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div>
//       <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//         <h2 className="text-lg font-semibold leading-none tracking-tight">Education</h2>
//         <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Add your educational details</p>

//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//             {fields.map((item, index) => {
//               // typed error object for this entry (safe indexing)
//               const entryErrors = (form.formState.errors.education?.[index] ?? undefined) as
//                 | Partial<Record<EducationKey, any>>
//                 | undefined;

//               return (
//                 <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//                   {educationFields.map((config) => (
//                     <FormField
//                       key={String(config.name)}
//                       control={form.control}
//                       name={`education.${index}.${String(config.name)}` as any} // <<< cast to any to satisfy RHF types
//                       render={({ field }) => (
//                         <FormItem className={config.colSpan || ""}>
//                           {config.type === "textarea" ? (
//                             <div className="flex justify-between items-end">
//                               <FormLabel className="text-slate-700 font-semibold text-md">{config.label}:</FormLabel>
//                               <Button
//                                 variant="outline"
//                                 onClick={() => generateEducationDescriptionFromAI(index)}
//                                 type="button"
//                                 size="sm"
//                                 className="border-primary text-primary flex gap-2"
//                                 disabled={isAiLoading}
//                               >
//                                 {isAiLoading && currentAiIndex === index ? (
//                                   <Loader2 size={16} className="animate-spin" />
//                                 ) : (
//                                   <Brain className="h-4 w-4" />
//                                 )}{" "}
//                                 Generate from AI
//                               </Button>
//                             </div>
//                           ) : (
//                             <FormLabel className="text-slate-700 font-semibold text-md">{config.label}:</FormLabel>
//                           )}

//                           <FormControl>
//                             {config.type === "textarea" ? (
//                               <Textarea
//                                 {...field}
//                                 value={String(field.value ?? "")}
//                                 onChange={(e) => {
//                                   field.onChange(e);
//                                   handleChange(index, e);
//                                 }}
//                                 className={`no-focus ${entryErrors && entryErrors[config.name as EducationKey] ? "error" : ""}`}
//                                 rows={6}
//                               />
//                             ) : config.name === "cgpa" ? (
//                               <div className="flex items-center gap-2">
//                                 <Input
//                                   type="text"
//                                   {...field}
//                                   value={String(field.value ?? "")}
//                                   onChange={(e) => {
//                                     field.onChange(e);
//                                     handleChange(index, e);
//                                   }}
//                                   className={`no-focus ${entryErrors && entryErrors[config.name as EducationKey] ? "error" : ""}`}
//                                   placeholder="e.g. 8.25"
//                                 />
//                                 <Button
//                                   size="sm"
//                                   type="button"
//                                   onClick={() => verifyCgpaWithCollege(index)}
//                                   disabled={cgpaVerifyStatus[index] === "verifying" || isAiLoading}
//                                   variant="outline"
//                                   className="whitespace-nowrap"
//                                 >
//                                   {cgpaVerifyStatus[index] === "verifying" ? (
//                                     <Loader2 size={14} className="animate-spin" />
//                                   ) : cgpaVerifyStatus[index] === "verified" ? (
//                                     "Verified ✓"
//                                   ) : cgpaVerifyStatus[index] === "invalid" ? (
//                                     "Invalid ✕"
//                                   ) : (
//                                     "Verify"
//                                   )}
//                                 </Button>
//                               </div>
//                             ) : (
//                               <Input
//                                 type={config.type}
//                                 {...field}
//                                 value={field.value as string}
//                                 onChange={(e) => {
//                                   field.onChange(e);
//                                   handleChange(index, e);
//                                 }}
//                                 className={`no-focus ${entryErrors && entryErrors[config.name as EducationKey] ? "error" : ""}`}
//                               />
//                             )}
//                           </FormControl>
//                           <FormMessage />
//                         </FormItem>
//                       )}
//                     />
//                   ))}

//                   <div className="col-span-2">
//                     {cgpaVerifyMessage[index] && (
//                       <p className={`text-sm mt-2 ${cgpaVerifyStatus[index] === "verified" ? "text-green-600" : "text-red-600"}`}>
//                         {cgpaVerifyMessage[index]}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               );
//             })}

//             <div className="mt-3 flex gap-2 justify-between">
//               <div className="flex gap-2">
//                 <Button variant="outline" onClick={AddNewEducation} className="text-primary" type="button">
//                   <Plus className="size-4 mr-2" /> Add More
//                 </Button>
//                 <Button variant="outline" onClick={() => RemoveEducation(fields.length - 1)} className="text-primary" type="button">
//                   <Minus className="size-4 mr-2" /> Remove
//                 </Button>
//               </div>

//               <Button type="submit" disabled={isLoading || !form.formState.isValid} className="bg-primary-700 hover:bg-primary-800 text-white">
//                 {isLoading ? (
//                   <>
//                     <Loader2 size={20} className="animate-spin" /> &nbsp; Saving
//                   </>
//                 ) : (
//                   "Save"
//                 )}
//               </Button>
//             </div>
//           </form>
//         </Form>
//       </div>

//       {aiGeneratedDescriptionList.length > 0 && (
//         <div className="my-5" ref={listRef}>
//           <h2 className="font-bold text-lg">Suggestions</h2>
//           {aiGeneratedDescriptionList.map((item: any, idx: number) => (
//             <div
//               key={idx}
//               onClick={() => {
//                 form.setValue(`education.${currentAiIndex}.description`, item?.description, { shouldValidate: true });
//                 handleInputChange({ target: { name: "education", value: form.getValues("education") } });
//               }}
//               className="p-5 shadow-lg my-4 rounded-lg border-t-2 cursor-pointer"
//             >
//               <h2 className="font-semibold my-1 text-primary text-gray-800">Level: {item?.activity_level}</h2>
//               <p className="text-justify text-gray-600">{item?.description}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default EducationForm;


// // app/components/resume/EducationForm.tsx
// "use client";

// import { Button } from "@/components/ui/button";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { useToast } from "@/components/ui/use-toast";
// import { generateEducationDescription } from "@/lib/actions/gemini.actions";
// import { addEducationToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { educationFields } from "@/lib/fields";
// import { EducationValidationSchema } from "@/lib/validations/resume";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useEffect, useRef, useState } from "react";
// import { useFieldArray, useForm } from "react-hook-form";
// import { z } from "zod";

// type EducationFormValues = z.infer<typeof EducationValidationSchema>;
// // typed utils for safe indexing
// type EducationEntry = EducationFormValues["education"][number];
// type EducationKey = keyof EducationEntry;

// const EducationForm = ({ params }: { params: { id: string } }) => {
//   const listRef = useRef<HTMLDivElement | null>(null);
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();

//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [aiGeneratedDescriptionList, setAiGeneratedDescriptionList] = useState<any[]>([]);
//   const [currentAiIndex, setCurrentAiIndex] = useState(0);

//   const [cgpaVerifyStatus, setCgpaVerifyStatus] = useState<
//     ("idle" | "verifying" | "verified" | "invalid")[]
//   >([]);
//   const [cgpaVerifyMessage, setCgpaVerifyMessage] = useState<string[]>([]);

//   const form = useForm<EducationFormValues>({
//     resolver: zodResolver(EducationValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       education:
//         formData?.education?.length > 0
//           ? formData.education.map((e: any) => ({
//               universityName: e.universityName ?? "",
//               degree: e.degree ?? "",
//               major: e.major ?? "",
//               startDate: e.startDate ?? "",
//               endDate: e.endDate ?? "",
//               description: e.description ?? "",
//               cgpa: e.cgpa ?? "",
//               usn: e.usn ?? "",
//             }))
//           : [
//               {
//                 universityName: "",
//                 degree: "",
//                 major: "",
//                 startDate: "",
//                 endDate: "",
//                 description: "",
//                 cgpa: "",
//                 usn: "",
//               },
//             ],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({
//     control: form.control,
//     name: "education",
//   });

//   // sync verification arrays with field count
//   useEffect(() => {
//     setCgpaVerifyStatus((prev) => {
//       const copy = [...prev];
//       while (copy.length < fields.length) copy.push("idle");
//       while (copy.length > fields.length) copy.pop();
//       return copy;
//     });
//     setCgpaVerifyMessage((prev) => {
//       const copy = [...prev];
//       while (copy.length < fields.length) copy.push("");
//       while (copy.length > fields.length) copy.pop();
//       return copy;
//     });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [fields.length]);

//   const handleChange = (
//     index: number,
//     event:
//       | React.ChangeEvent<HTMLInputElement>
//       | React.ChangeEvent<HTMLTextAreaElement>
//       | { target: { name: string; value: string } }
//   ) => {
//     const { name, value } = event.target;
//     const newEntries = form.getValues("education").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({
//       target: { name: "education", value: newEntries },
//     });

//     // If user edits cgpa or usn, reset verify status for that entry and top-level cgpaVerified
//     if (name === "cgpa" || name === "usn") {
//       setCgpaVerifyStatus((s) => {
//         const c = [...s];
//         c[index] = "idle";
//         return c;
//       });
//       setCgpaVerifyMessage((s) => {
//         const c = [...s];
//         c[index] = "";
//         return c;
//       });

//       // Hide CGPA in resume while unverified
//       handleInputChange({ target: { name: "cgpaVerified", value: false } });
//       // optionally clear top-level cgpa (so preview hides it)
//       handleInputChange({ target: { name: "cgpa", value: "" } });
//     }
//   };

//   const AddNewEducation = () => {
//     const newEntry: EducationEntry = {
//       universityName: "",
//       degree: "",
//       major: "",
//       startDate: "",
//       endDate: "",
//       description: "",
//       cgpa: "",
//       usn: "",
//     } as any;
//     append(newEntry as any);
//     handleInputChange({
//       target: { name: "education", value: form.getValues("education").concat([newEntry]) },
//     });
//   };

//   const RemoveEducation = (index: number) => {
//     remove(index);
//     const newEntries = form.getValues("education");
//     if (currentAiIndex >= newEntries.length) {
//       setCurrentAiIndex(newEntries.length - 1 >= 0 ? newEntries.length - 1 : 0);
//     }
//     setCgpaVerifyStatus((s) => {
//       const c = [...s];
//       if (index < c.length) c.splice(index, 1);
//       return c;
//     });
//     setCgpaVerifyMessage((s) => {
//       const c = [...s];
//       if (index < c.length) c.splice(index, 1);
//       return c;
//     });
//     handleInputChange({ target: { name: "education", value: newEntries } });

//     // If we removed the verified CGPA entry, ensure top-level cgpaVerified reflects remaining data
//     const anyVerified = (cgpaVerifyStatus.filter((st, i) => i !== index).some((st) => st === "verified"));
//     if (!anyVerified) {
//       handleInputChange({ target: { name: "cgpaVerified", value: false } });
//       handleInputChange({ target: { name: "cgpa", value: "" } });
//     }
//   };

//   const generateEducationDescriptionFromAI = async (index: number) => {
//     const education = form.getValues("education")[index];
//     if (!education.universityName || !education.degree || !education.major) {
//       toast({
//         title: "Uh Oh! Something went wrong.",
//         description:
//           "Please enter the name of institute, degree and major to generate description.",
//         variant: "destructive",
//       });
//       return;
//     }

//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const result = await generateEducationDescription(
//         `${education.universityName} on ${education.degree} in ${education.major}`
//       );
//       setAiGeneratedDescriptionList(result || []);
//       setTimeout(() => {
//         listRef?.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
//       }, 100);
//     } catch (err: any) {
//       toast({ title: "AI generation error", description: err?.message ?? "Failed to generate description", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//     }
//   };

//   // ---------- VERIFIED FUNCTION (integrated) ----------
//   async function verifyCgpaWithCollege(index: number) {
//     const entry = form.getValues("education")[index] ?? ({} as any);
//     const usn = String((entry as any).usn || "").trim().toUpperCase();
//     const cgpa = (entry as any).cgpa;

//     // Try to obtain user's name from global formData / profile fields
//     const fullName =
//       (formData && (formData.fullName || formData.name || (formData.firstName && formData.lastName && `${formData.firstName} ${formData.lastName}`))) ||
//       (entry as any).name || // fallback: if user has name in this entry (unlikely)
//       "";

//     if (!fullName || String(fullName).trim() === "") {
//       toast({
//         title: "Full name required",
//         description: "Please set your full name in your profile (or enter it in the Education form) before verification.",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!usn) {
//       toast({ title: "Enter USN", description: "Please enter your USN for verification", variant: "destructive" });
//       return;
//     }
//     if ((cgpa === undefined || cgpa === null || String(cgpa).trim() === "") && cgpa !== 0) {
//       toast({ title: "Enter CGPA", description: "Please enter CGPA for verification", variant: "destructive" });
//       return;
//     }

//     setCgpaVerifyStatus((s) => {
//       const c = [...s];
//       c[index] = "verifying";
//       return c;
//     });
//     setCgpaVerifyMessage((s) => {
//       const c = [...s];
//       c[index] = "";
//       return c;
//     });

//     try {
//       // include resumeId so server persists cgpaVerified on resume doc
//       const res = await fetch("/api/verify-cgpa", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ usn, cgpa, name: fullName, resumeId: params.id }),
//       });
//       const json = await res.json();

//       if (res.ok && json.valid) {
//         // mark this entry verified locally
//         setCgpaVerifyStatus((s) => {
//           const c = [...s];
//           c[index] = "verified";
//           return c;
//         });
//         setCgpaVerifyMessage((s) => {
//           const c = [...s];
//           c[index] = `Verified — official CGPA: ${json.officialCgpa}`;
//           return c;
//         });

//         // update the entry's cgpa to normalized official value
//         form.setValue(`education.${index}.cgpa`, String(json.officialCgpa), { shouldValidate: true });
//         handleInputChange({ target: { name: "education", value: form.getValues("education") } });

//         // IMPORTANT: update top-level flags so ResumePreview will show CGPA
//         handleInputChange({ target: { name: "cgpaVerified", value: true } });
//         handleInputChange({ target: { name: "cgpa", value: json.officialCgpa } });

//         toast({ title: "CGPA verified", description: "CGPA validated against college records." });
//       } else {
//         // server may return friendly message: student not found, name mismatch, cgpa mismatch
//         setCgpaVerifyStatus((s) => {
//           const c = [...s];
//           c[index] = "invalid";
//           return c;
//         });
//         const msg = json?.message || "Verification failed";
//         setCgpaVerifyMessage((s) => {
//           const c = [...s];
//           c[index] = msg;
//           return c;
//         });

//         // ensure top-level remains unverified and cgpa not shown
//         handleInputChange({ target: { name: "cgpaVerified", value: false } });
//         handleInputChange({ target: { name: "cgpa", value: "" } });

//         toast({ title: "Verification failed", description: msg, variant: "destructive" });
//       }
//     } catch (err: any) {
//       setCgpaVerifyStatus((s) => {
//         const c = [...s];
//         c[index] = "invalid";
//         return c;
//       });
//       setCgpaVerifyMessage((s) => {
//         const c = [...s];
//         c[index] = err?.message ?? "Verification error";
//         return c;
//       });

//       // ensure top-level remains unverified and cgpa not shown
//       handleInputChange({ target: { name: "cgpaVerified", value: false } });
//       handleInputChange({ target: { name: "cgpa", value: "" } });

//       toast({ title: "Verification error", description: err?.message ?? "Something went wrong", variant: "destructive" });
//     }
//   }
//   // -------------------------------------------------------

//   const onSave = async (data: EducationFormValues) => {
//     // If cgpa exists and is non-empty, ensure verified
//     for (let i = 0; i < data.education.length; i++) {
//       const cg = (data.education as any)[i]?.cgpa;
//       if (cg !== undefined && cg !== null && String(cg).trim() !== "" && cgpaVerifyStatus[i] !== "verified") {
//         toast({
//           title: "Unverified CGPA",
//           description: `Please verify CGPA for entry ${i + 1} before saving.`,
//           variant: "destructive",
//         });
//         return;
//       }
//     }

//     setIsLoading(true);
//     try {
//       const educationForResume = data.education.map((entry: any) => {
//         const { usn, ...rest } = entry;
//         return rest;
//       });

//       const result = await addEducationToResume(params.id, educationForResume);
//       if (result.success) {
//         toast({ title: "Information saved.", description: "Educational details updated successfully." });
//         handleInputChange({ target: { name: "education", value: data.education } });
//       } else {
//         toast({ title: "Uh Oh! Something went wrong.", description: result?.error, variant: "destructive" });
//       }
//     } catch (err: any) {
//       toast({ title: "Error", description: err?.message ?? "Something went wrong", variant: "destructive" });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div>
//       <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//         <h2 className="text-lg font-semibold leading-none tracking-tight">Education</h2>
//         <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Add your educational details</p>

//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//             {fields.map((item, index) => {
//               // typed error object for this entry (safe indexing)
//               const entryErrors = (form.formState.errors.education?.[index] ?? undefined) as
//                 | Partial<Record<EducationKey, any>>
//                 | undefined;

//               return (
//                 <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//                   {educationFields.map((config) => (
//                     <FormField
//                       key={String(config.name)}
//                       control={form.control}
//                       name={`education.${index}.${String(config.name)}` as any}
//                       render={({ field }) => (
//                         <FormItem className={config.colSpan || ""}>
//                           {config.type === "textarea" ? (
//                             <div className="flex justify-between items-end">
//                               <FormLabel className="text-slate-700 font-semibold text-md">{config.label}:</FormLabel>
//                               <Button
//                                 variant="outline"
//                                 onClick={() => generateEducationDescriptionFromAI(index)}
//                                 type="button"
//                                 size="sm"
//                                 className="border-primary text-primary flex gap-2"
//                                 disabled={isAiLoading}
//                               >
//                                 {isAiLoading && currentAiIndex === index ? (
//                                   <Loader2 size={16} className="animate-spin" />
//                                 ) : (
//                                   <Brain className="h-4 w-4" />
//                                 )}{" "}
//                                 Generate from AI
//                               </Button>
//                             </div>
//                           ) : (
//                             <FormLabel className="text-slate-700 font-semibold text-md">{config.label}:</FormLabel>
//                           )}

//                           <FormControl>
//                             {config.type === "textarea" ? (
//                               <Textarea
//                                 {...field}
//                                 value={String(field.value ?? "")}
//                                 onChange={(e) => {
//                                   field.onChange(e);
//                                   handleChange(index, e);
//                                 }}
//                                 className={`no-focus ${entryErrors && entryErrors[config.name as EducationKey] ? "error" : ""}`}
//                                 rows={6}
//                               />
//                             ) : config.name === "cgpa" ? (
//                               <div className="flex items-center gap-2">
//                                 <Input
//                                   type="text"
//                                   {...field}
//                                   value={String(field.value ?? "")}
//                                   onChange={(e) => {
//                                     field.onChange(e);
//                                     handleChange(index, e);
//                                   }}
//                                   className={`no-focus ${entryErrors && entryErrors[config.name as EducationKey] ? "error" : ""}`}
//                                   placeholder="e.g. 8.25"
//                                 />
//                                 <Button
//                                   size="sm"
//                                   type="button"
//                                   onClick={() => verifyCgpaWithCollege(index)}
//                                   disabled={cgpaVerifyStatus[index] === "verifying" || isAiLoading}
//                                   variant="outline"
//                                   className="whitespace-nowrap"
//                                 >
//                                   {cgpaVerifyStatus[index] === "verifying" ? (
//                                     <Loader2 size={14} className="animate-spin" />
//                                   ) : cgpaVerifyStatus[index] === "verified" ? (
//                                     "Verified ✓"
//                                   ) : cgpaVerifyStatus[index] === "invalid" ? (
//                                     "Invalid ✕"
//                                   ) : (
//                                     "Verify"
//                                   )}
//                                 </Button>
//                               </div>
//                             ) : (
//                               <Input
//                                 type={config.type}
//                                 {...field}
//                                 value={field.value as string}
//                                 onChange={(e) => {
//                                   field.onChange(e);
//                                   handleChange(index, e);
//                                 }}
//                                 className={`no-focus ${entryErrors && entryErrors[config.name as EducationKey] ? "error" : ""}`}
//                               />
//                             )}
//                           </FormControl>
//                           <FormMessage />
//                         </FormItem>
//                       )}
//                     />
//                   ))}

//                   <div className="col-span-2">
//                     {cgpaVerifyMessage[index] && (
//                       <p className={`text-sm mt-2 ${cgpaVerifyStatus[index] === "verified" ? "text-green-600" : "text-red-600"}`}>
//                         {cgpaVerifyMessage[index]}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               );
//             })}

//             <div className="mt-3 flex gap-2 justify-between">
//               <div className="flex gap-2">
//                 <Button variant="outline" onClick={AddNewEducation} className="text-primary" type="button">
//                   <Plus className="size-4 mr-2" /> Add More
//                 </Button>
//                 <Button variant="outline" onClick={() => RemoveEducation(fields.length - 1)} className="text-primary" type="button">
//                   <Minus className="size-4 mr-2" /> Remove
//                 </Button>
//               </div>

//               <Button type="submit" disabled={isLoading || !form.formState.isValid} className="bg-primary-700 hover:bg-primary-800 text-white">
//                 {isLoading ? (
//                   <>
//                     <Loader2 size={20} className="animate-spin" /> &nbsp; Saving
//                   </>
//                 ) : (
//                   "Save"
//                 )}
//               </Button>
//             </div>
//           </form>
//         </Form>
//       </div>

//       {aiGeneratedDescriptionList.length > 0 && (
//         <div className="my-5" ref={listRef}>
//           <h2 className="font-bold text-lg">Suggestions</h2>
//           {aiGeneratedDescriptionList.map((item: any, idx: number) => (
//             <div
//               key={idx}
//               onClick={() => {
//                 form.setValue(`education.${currentAiIndex}.description`, item?.description, { shouldValidate: true });
//                 handleInputChange({ target: { name: "education", value: form.getValues("education") } });
//               }}
//               className="p-5 shadow-lg my-4 rounded-lg border-t-2 cursor-pointer"
//             >
//               <h2 className="font-semibold my-1 text-primary text-gray-800">Level: {item?.activity_level}</h2>
//               <p className="text-justify text-gray-600">{item?.description}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default EducationForm;


// app/components/resume/EducationForm.tsx
"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { generateEducationDescription } from "@/lib/actions/gemini.actions";
import { addEducationToResume } from "@/lib/actions/resume.actions";
import { useFormContext } from "@/lib/context/FormProvider";
import { educationFields } from "@/lib/fields";
import { EducationValidationSchema } from "@/lib/validations/resume";
import { zodResolver } from "@hookform/resolvers/zod";
import { Brain, Loader2, Minus, Plus } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

type EducationFormValues = z.infer<typeof EducationValidationSchema>;
// typed utils for safe indexing
type EducationEntry = EducationFormValues["education"][number];
type EducationKey = keyof EducationEntry;

const EducationForm = ({ params }: { params: { id: string } }) => {
  const listRef = useRef<HTMLDivElement | null>(null);
  const { formData, handleInputChange } = useFormContext();
  const { toast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiGeneratedDescriptionList, setAiGeneratedDescriptionList] = useState<any[]>([]);
  const [currentAiIndex, setCurrentAiIndex] = useState(0);

  const [cgpaVerifyStatus, setCgpaVerifyStatus] = useState<
    ("idle" | "verifying" | "verified" | "invalid")[]
  >([]);
  const [cgpaVerifyMessage, setCgpaVerifyMessage] = useState<string[]>([]);

  const form = useForm<EducationFormValues>({
    resolver: zodResolver(EducationValidationSchema),
    mode: "onChange",
    defaultValues: {
      education:
        formData?.education?.length > 0
          ? formData.education.map((e: any) => ({
              universityName: e.universityName ?? "",
              degree: e.degree ?? "",
              major: e.major ?? "",
              startDate: e.startDate ?? "",
              endDate: e.endDate ?? "",
              description: e.description ?? "",
              cgpa: e.cgpa ?? "",
              usn: e.usn ?? "",
            }))
          : [
              {
                universityName: "",
                degree: "",
                major: "",
                startDate: "",
                endDate: "",
                description: "",
                cgpa: "",
                usn: "",
              },
            ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "education",
  });

  // sync verification arrays with field count
  useEffect(() => {
    setCgpaVerifyStatus((prev) => {
      const copy = [...prev];
      while (copy.length < fields.length) copy.push("idle");
      while (copy.length > fields.length) copy.pop();
      return copy;
    });
    setCgpaVerifyMessage((prev) => {
      const copy = [...prev];
      while (copy.length < fields.length) copy.push("");
      while (copy.length > fields.length) copy.pop();
      return copy;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fields.length]);

  const handleChange = (
    index: number,
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
      | { target: { name: string; value: string } }
  ) => {
    const { name, value } = event.target;
    const newEntries = form.getValues("education").slice();
    newEntries[index] = { ...newEntries[index], [name]: value };
    handleInputChange({
      target: { name: "education", value: newEntries },
    });

    // If user edits cgpa or usn, reset verify status for that entry and CLEAR top-level verified flags
    if (name === "cgpa" || name === "usn") {
      setCgpaVerifyStatus((s) => {
        const c = [...s];
        c[index] = "idle";
        return c;
      });
      setCgpaVerifyMessage((s) => {
        const c = [...s];
        c[index] = "";
        return c;
      });

      // Hide CGPA in resume while unverified and clear any verified index
      handleInputChange({ target: { name: "cgpaVerified", value: false } });
      handleInputChange({ target: { name: "cgpa", value: "" } });
      handleInputChange({ target: { name: "cgpaVerifiedIndex", value: null } });
    }
  };

  const AddNewEducation = () => {
    const newEntry: EducationEntry = {
      universityName: "",
      degree: "",
      major: "",
      startDate: "",
      endDate: "",
      description: "",
      cgpa: "",
      usn: "",
    } as any;
    append(newEntry as any);
    handleInputChange({
      target: { name: "education", value: form.getValues("education").concat([newEntry]) },
    });
  };

  const RemoveEducation = (index: number) => {
    remove(index);
    const newEntries = form.getValues("education");
    if (currentAiIndex >= newEntries.length) {
      setCurrentAiIndex(newEntries.length - 1 >= 0 ? newEntries.length - 1 : 0);
    }
    setCgpaVerifyStatus((s) => {
      const c = [...s];
      if (index < c.length) c.splice(index, 1);
      return c;
    });
    setCgpaVerifyMessage((s) => {
      const c = [...s];
      if (index < c.length) c.splice(index, 1);
      return c;
    });
    handleInputChange({ target: { name: "education", value: newEntries } });

    // If the removed entry was the verified one, clear top-level verified flags
    if (formData?.cgpaVerifiedIndex === index) {
      handleInputChange({ target: { name: "cgpaVerified", value: false } });
      handleInputChange({ target: { name: "cgpa", value: "" } });
      handleInputChange({ target: { name: "cgpaVerifiedIndex", value: null } });
    }
  };

  const generateEducationDescriptionFromAI = async (index: number) => {
    const education = form.getValues("education")[index];
    if (!education.universityName || !education.degree || !education.major) {
      toast({
        title: "Uh Oh! Something went wrong.",
        description:
          "Please enter the name of institute, degree and major to generate description.",
        variant: "destructive",
      });
      return;
    }

    setCurrentAiIndex(index);
    setIsAiLoading(true);
    try {
      const result = await generateEducationDescription(
        `${education.universityName} on ${education.degree} in ${education.major}`
      );
      setAiGeneratedDescriptionList(result || []);
      setTimeout(() => {
        listRef?.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err: any) {
      toast({ title: "AI generation error", description: err?.message ?? "Failed to generate description", variant: "destructive" });
    } finally {
      setIsAiLoading(false);
    }
  };

  // ---------- VERIFIED FUNCTION (integrated) ----------
  async function verifyCgpaWithCollege(index: number) {
    const entry = form.getValues("education")[index] ?? ({} as any);
    const usn = String((entry as any).usn || "").trim().toUpperCase();
    const cgpa = (entry as any).cgpa;

    // Try to obtain user's name from global formData / profile fields
    const fullName =
      (formData && (formData.fullName || formData.name || (formData.firstName && formData.lastName && `${formData.firstName} ${formData.lastName}`))) ||
      (entry as any).name || // fallback: if user has name in this entry (unlikely)
      "";

    if (!fullName || String(fullName).trim() === "") {
      toast({
        title: "Full name required",
        description: "Please set your full name in your profile (or enter it in the Education form) before verification.",
        variant: "destructive",
      });
      return;
    }

    if (!usn) {
      toast({ title: "Enter USN", description: "Please enter your USN for verification", variant: "destructive" });
      return;
    }
    if ((cgpa === undefined || cgpa === null || String(cgpa).trim() === "") && cgpa !== 0) {
      toast({ title: "Enter CGPA", description: "Please enter CGPA for verification", variant: "destructive" });
      return;
    }

    setCgpaVerifyStatus((s) => {
      const c = [...s];
      c[index] = "verifying";
      return c;
    });
    setCgpaVerifyMessage((s) => {
      const c = [...s];
      c[index] = "";
      return c;
    });

    try {
      // include resumeId so server can persist verification to the resume if implemented
      const res = await fetch("/api/verify-cgpa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usn, cgpa, name: fullName, resumeId: params.id }),
      });
      const json = await res.json();

      if (res.ok && json.valid) {
        // mark this entry verified locally
        setCgpaVerifyStatus((s) => {
          const c = [...s];
          c[index] = "verified";
          return c;
        });
        setCgpaVerifyMessage((s) => {
          const c = [...s];
          c[index] = `Verified — official CGPA: ${json.officialCgpa}`;
          return c;
        });

        // update the entry's cgpa to normalized official value
        form.setValue(`education.${index}.cgpa`, String(json.officialCgpa), { shouldValidate: true });
        handleInputChange({ target: { name: "education", value: form.getValues("education") } });

        // IMPORTANT: update top-level flags so ResumePreview will show CGPA for this entry only
        handleInputChange({ target: { name: "cgpaVerified", value: true } });
        handleInputChange({ target: { name: "cgpa", value: json.officialCgpa } });
        handleInputChange({ target: { name: "cgpaVerifiedIndex", value: index } });

        toast({ title: "CGPA verified", description: "CGPA validated against college records." });
      } else {
        // server may return friendly message: student not found, name mismatch, cgpa mismatch
        setCgpaVerifyStatus((s) => {
          const c = [...s];
          c[index] = "invalid";
          return c;
        });
        const msg = json?.message || "Verification failed";
        setCgpaVerifyMessage((s) => {
          const c = [...s];
          c[index] = msg;
          return c;
        });

        // ensure top-level remains unverified and cgpa not shown
        handleInputChange({ target: { name: "cgpaVerified", value: false } });
        handleInputChange({ target: { name: "cgpa", value: "" } });
        handleInputChange({ target: { name: "cgpaVerifiedIndex", value: null } });

        toast({ title: "Verification failed", description: msg, variant: "destructive" });
      }
    } catch (err: any) {
      setCgpaVerifyStatus((s) => {
        const c = [...s];
        c[index] = "invalid";
        return c;
      });
      setCgpaVerifyMessage((s) => {
        const c = [...s];
        c[index] = err?.message ?? "Verification error";
        return c;
      });

      // ensure top-level remains unverified and cgpa not shown
      handleInputChange({ target: { name: "cgpaVerified", value: false } });
      handleInputChange({ target: { name: "cgpa", value: "" } });
      handleInputChange({ target: { name: "cgpaVerifiedIndex", value: null } });

      toast({ title: "Verification error", description: err?.message ?? "Something went wrong", variant: "destructive" });
    }
  }
  // -------------------------------------------------------

  const onSave = async (data: EducationFormValues) => {
    // If cgpa exists and is non-empty, ensure verified
    for (let i = 0; i < data.education.length; i++) {
      const cg = (data.education as any)[i]?.cgpa;
      if (cg !== undefined && cg !== null && String(cg).trim() !== "" && cgpaVerifyStatus[i] !== "verified") {
        toast({
          title: "Unverified CGPA",
          description: `Please verify CGPA for entry ${i + 1} before saving.`,
          variant: "destructive",
        });
        return;
      }
    }

    setIsLoading(true);
    try {
      const educationForResume = data.education.map((entry: any) => {
        const { usn, ...rest } = entry;
        return rest;
      });

      const result = await addEducationToResume(params.id, educationForResume);
      if (result.success) {
        toast({ title: "Information saved.", description: "Educational details updated successfully." });
        handleInputChange({ target: { name: "education", value: data.education } });
      } else {
        toast({ title: "Uh Oh! Something went wrong.", description: result?.error, variant: "destructive" });
      }
    } catch (err: any) {
      toast({ title: "Error", description: err?.message ?? "Something went wrong", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
        <h2 className="text-lg font-semibold leading-none tracking-tight">Education</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Add your educational details</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
            {fields.map((item, index) => {
              // typed error object for this entry (safe indexing)
              const entryErrors = (form.formState.errors.education?.[index] ?? undefined) as
                | Partial<Record<EducationKey, any>>
                | undefined;

              return (
                <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
                  {educationFields.map((config) => (
                    <FormField
                      key={String(config.name)}
                      control={form.control}
                      name={`education.${index}.${String(config.name)}` as any}
                      render={({ field }) => (
                        <FormItem className={config.colSpan || ""}>
                          {config.type === "textarea" ? (
                            <div className="flex justify-between items-end">
                              <FormLabel className="text-slate-700 font-semibold text-md">{config.label}:</FormLabel>
                              <Button
                                variant="outline"
                                onClick={() => generateEducationDescriptionFromAI(index)}
                                type="button"
                                size="sm"
                                className="border-primary text-primary flex gap-2"
                                disabled={isAiLoading}
                              >
                                {isAiLoading && currentAiIndex === index ? (
                                  <Loader2 size={16} className="animate-spin" />
                                ) : (
                                  <Brain className="h-4 w-4" />
                                )}{" "}
                                Generate from AI
                              </Button>
                            </div>
                          ) : (
                            <FormLabel className="text-slate-700 font-semibold text-md">{config.label}:</FormLabel>
                          )}

                          <FormControl>
                            {config.type === "textarea" ? (
                              <Textarea
                                {...field}
                                value={String(field.value ?? "")}
                                onChange={(e) => {
                                  field.onChange(e);
                                  handleChange(index, e);
                                }}
                                className={`no-focus ${entryErrors && entryErrors[config.name as EducationKey] ? "error" : ""}`}
                                rows={6}
                              />
                            ) : config.name === "cgpa" ? (
                              <div className="flex items-center gap-2">
                                <Input
                                  type="text"
                                  {...field}
                                  value={String(field.value ?? "")}
                                  onChange={(e) => {
                                    field.onChange(e);
                                    handleChange(index, e);
                                  }}
                                  className={`no-focus ${entryErrors && entryErrors[config.name as EducationKey] ? "error" : ""}`}
                                  placeholder="e.g. 8.25"
                                />
                                <Button
                                  size="sm"
                                  type="button"
                                  onClick={() => verifyCgpaWithCollege(index)}
                                  disabled={cgpaVerifyStatus[index] === "verifying" || isAiLoading}
                                  variant="outline"
                                  className="whitespace-nowrap"
                                >
                                  {cgpaVerifyStatus[index] === "verifying" ? (
                                    <Loader2 size={14} className="animate-spin" />
                                  ) : cgpaVerifyStatus[index] === "verified" ? (
                                    "Verified ✓"
                                  ) : cgpaVerifyStatus[index] === "invalid" ? (
                                    "Invalid ✕"
                                  ) : (
                                    "Verify"
                                  )}
                                </Button>
                              </div>
                            ) : (
                              <Input
                                type={config.type}
                                {...field}
                                value={field.value as string}
                                onChange={(e) => {
                                  field.onChange(e);
                                  handleChange(index, e);
                                }}
                                className={`no-focus ${entryErrors && entryErrors[config.name as EducationKey] ? "error" : ""}`}
                              />
                            )}
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}

                  <div className="col-span-2">
                    {cgpaVerifyMessage[index] && (
                      <p className={`text-sm mt-2 ${cgpaVerifyStatus[index] === "verified" ? "text-green-600" : "text-red-600"}`}>
                        {cgpaVerifyMessage[index]}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="mt-3 flex gap-2 justify-between">
              <div className="flex gap-2">
                <Button variant="outline" onClick={AddNewEducation} className="text-primary" type="button">
                  <Plus className="size-4 mr-2" /> Add More
                </Button>
                <Button variant="outline" onClick={() => RemoveEducation(fields.length - 1)} className="text-primary" type="button">
                  <Minus className="size-4 mr-2" /> Remove
                </Button>
              </div>

              <Button type="submit" disabled={isLoading || !form.formState.isValid} className="bg-primary-700 hover:bg-primary-800 text-white">
                {isLoading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" /> &nbsp; Saving
                  </>
                ) : (
                  "Save"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </div>

      {aiGeneratedDescriptionList.length > 0 && (
        <div className="my-5" ref={listRef}>
          <h2 className="font-bold text-lg">Suggestions</h2>
          {aiGeneratedDescriptionList.map((item: any, idx: number) => (
            <div
              key={idx}
              onClick={() => {
                form.setValue(`education.${currentAiIndex}.description`, item?.description, { shouldValidate: true });
                handleInputChange({ target: { name: "education", value: form.getValues("education") } });
              }}
              className="p-5 shadow-lg my-4 rounded-lg border-t-2 cursor-pointer"
            >
              <h2 className="font-semibold my-1 text-primary text-gray-800">Level: {item?.activity_level}</h2>
              <p className="text-justify text-gray-600">{item?.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EducationForm;
