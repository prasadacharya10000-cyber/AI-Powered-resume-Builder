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

  async function verifyCgpaWithCollege(index: number) {
    const entry = form.getValues("education")[index] ?? ({} as any);
    const usn = String((entry as any).usn || "").trim().toUpperCase();
    const cgpa = (entry as any).cgpa;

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
      const res = await fetch("/api/verify-cgpa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usn, cgpa }),
      });
      const json = await res.json();

      if (res.ok && json.valid) {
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

        form.setValue(`education.${index}.cgpa`, String(json.officialCgpa), { shouldValidate: true });
        handleInputChange({ target: { name: "education", value: form.getValues("education") } });

        toast({ title: "CGPA verified", description: "CGPA validated against college records." });
      } else {
        setCgpaVerifyStatus((s) => {
          const c = [...s];
          c[index] = "invalid";
          return c;
        });
        setCgpaVerifyMessage((s) => {
          const c = [...s];
          c[index] = json.message || "Verification failed";
          return c;
        });
        toast({ title: "Verification failed", description: json.message || "CGPA mismatch", variant: "destructive" });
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
      toast({ title: "Verification error", description: err?.message ?? "Something went wrong", variant: "destructive" });
    }
  }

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
                      name={`education.${index}.${String(config.name)}` as any} // <<< cast to any to satisfy RHF types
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



// components/forms/EducationForm.tsx
// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { Brain, Loader2, Minus, Plus, Calendar } from "lucide-react";

// import { useFieldArray, useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";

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
// import { EducationValidationSchema } from "@/lib/validations/resume";
// import { educationFields } from "@/lib/fields";

// type EducationFormValues = z.infer<typeof EducationValidationSchema>;
// type EducationEntry = EducationFormValues["education"][number];
// type EducationKey = keyof EducationEntry;

// /**
//  * Small read-only input that shows a calendar icon button on the right.
//  * Used as react-datepicker customInput to mimic the Experience date picker style.
//  */
// const DateInput = React.forwardRef<HTMLInputElement, { value?: string; onClick?: () => void; placeholder?: string }>(
//   ({ value, onClick, placeholder }, ref) => {
//     return (
//       <div className="relative">
//         <input
//           ref={ref as any}
//           readOnly
//           onClick={onClick}
//           value={value ?? ""}
//           placeholder={placeholder}
//           className="w-full border rounded-md px-3 py-2 pr-10 bg-white no-focus"
//         />
//         <button
//           type="button"
//           onClick={onClick}
//           className="absolute right-2 top-1/2 -translate-y-1/2"
//           aria-hidden
//         >
//           <Calendar className="h-4 w-4 text-gray-400" />
//         </button>
//       </div>
//     );
//   }
// );
// DateInput.displayName = "DateInput";

// const parseDateOrNull = (v: any): Date | null => {
//   if (!v) return null;
//   try {
//     const d = new Date(String(v));
//     return isNaN(d.getTime()) ? null : d;
//   } catch {
//     return null;
//   }
// };

// const EducationForm = ({ params }: { params: { id: string } }) => {
//   const listRef = useRef<HTMLDivElement | null>(null);
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();

//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [aiGeneratedDescriptionList, setAiGeneratedDescriptionList] = useState<any[]>([]);
//   const [currentAiIndex, setCurrentAiIndex] = useState(0);

//   const [cgpaVerifyStatus, setCgpaVerifyStatus] = useState<("idle" | "verifying" | "verified" | "invalid")[]>([]);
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
//               usn: e.usn ?? "", // user-entered for verification; won't be saved to resume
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

//   // keep cgpa verification arrays in sync with fields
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
//   }, [fields.length]);

//   const handleChange = (
//     index: number,
//     event: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement> | { target: { name: string; value: string } }
//   ) => {
//     const { name, value } = event.target;
//     const newEntries = form.getValues("education").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "education", value: newEntries } });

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
//     handleInputChange({ target: { name: "education", value: form.getValues("education").concat([newEntry]) } });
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
//       toast({ title: "Uh Oh!", description: "Please enter institute, degree and major to generate description.", variant: "destructive" });
//       return;
//     }

//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const result = await generateEducationDescription(`${education.universityName} ${education.degree} ${education.major}`);
//       setAiGeneratedDescriptionList(result || []);
//       setTimeout(() => listRef?.current?.scrollIntoView?.({ behavior: "smooth", block: "start" }), 100);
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
//     // ensure cgpa verified if present
//     for (let i = 0; i < data.education.length; i++) {
//       const cg = (data.education as any)[i]?.cgpa;
//       if (cg !== undefined && cg !== null && String(cg).trim() !== "" && cgpaVerifyStatus[i] !== "verified") {
//         toast({ title: "Unverified CGPA", description: `Please verify CGPA for entry ${i + 1} before saving.`, variant: "destructive" });
//         return;
//       }
//     }

//     setIsLoading(true);
//     try {
//       // strip USN before saving to resume (we only keep cgpa)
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
//         <p className="mt-1 text-sm text-slate-500">Add your educational details</p>

//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//             {fields.map((item, index) => {
//               const entryErrors = (form.formState.errors.education?.[index] ?? undefined) as Partial<Record<EducationKey, any>> | undefined;

//               return (
//                 <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//                   {/* University - full width */}
//                   <FormField
//                     control={form.control}
//                     name={`education.${index}.universityName` as const}
//                     render={({ field }) => (
//                       <FormItem className="col-span-2">
//                         <FormLabel className="text-slate-700 font-semibold text-md">Name of Institute:</FormLabel>
//                         <FormControl>
//                           <Input
//                             {...field}
//                             value={String(field.value ?? "")}
//                             onChange={(e) => {
//                               field.onChange(e);
//                               handleChange(index, e);
//                             }}
//                           />
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />

//                   {/* Degree (left) */}
//                   <FormField
//                     control={form.control}
//                     name={`education.${index}.degree` as const}
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel className="text-slate-700 font-semibold text-md">Degree:</FormLabel>
//                         <FormControl>
//                           <Input
//                             {...field}
//                             value={String(field.value ?? "")}
//                             onChange={(e) => {
//                               field.onChange(e);
//                               handleChange(index, e);
//                             }}
//                           />
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />

//                   {/* Major (right) */}
//                   <FormField
//                     control={form.control}
//                     name={`education.${index}.major` as const}
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel className="text-slate-700 font-semibold text-md">Major / Branch:</FormLabel>
//                         <FormControl>
//                           <Input
//                             {...field}
//                             value={String(field.value ?? "")}
//                             onChange={(e) => {
//                               field.onChange(e);
//                               handleChange(index, e);
//                             }}
//                           />
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />

//                   {/* CGPA (left) */}
//                   <FormField
//                     control={form.control}
//                     name={`education.${index}.cgpa` as const}
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel className="text-slate-700 font-semibold text-md">CGPA:</FormLabel>
//                         <FormControl>
//                           <div className="flex gap-2">
//                             <Input
//                               {...field}
//                               value={String(field.value ?? "")}
//                               onChange={(e) => {
//                                 field.onChange(e);
//                                 handleChange(index, e);
//                               }}
//                               placeholder="e.g. 8.25"
//                             />
//                             <Button
//                               size="sm"
//                               type="button"
//                               onClick={() => verifyCgpaWithCollege(index)}
//                               disabled={cgpaVerifyStatus[index] === "verifying" || isAiLoading}
//                               variant="outline"
//                               className="whitespace-nowrap"
//                             >
//                               {cgpaVerifyStatus[index] === "verifying" ? (
//                                 <Loader2 size={14} className="animate-spin" />
//                               ) : cgpaVerifyStatus[index] === "verified" ? (
//                                 "Verified ✓"
//                               ) : cgpaVerifyStatus[index] === "invalid" ? (
//                                 "Invalid ✕"
//                               ) : (
//                                 "Verify"
//                               )}
//                             </Button>
//                           </div>
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />

//                   {/* USN (right) */}
//                   <FormField
//                     control={form.control}
//                     name={`education.${index}.usn` as const}
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel className="text-slate-700 font-semibold text-md">USN / Roll No.:</FormLabel>
//                         <FormControl>
//                           <Input
//                             {...field}
//                             value={String(field.value ?? "")}
//                             onChange={(e) => {
//                               field.onChange(e);
//                               handleChange(index, e);
//                             }}
//                             placeholder="Enter USN for verification"
//                           />
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />

//                   {/* Start Date (left) - label above input */}
//                   <FormField
//                     control={form.control}
//                     name={`education.${index}.startDate` as const}
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel className="text-slate-700 font-semibold text-md">Start Date:</FormLabel>
//                         <FormControl>
//                           <DatePicker
//                             selected={parseDateOrNull(field.value)}
//                             onChange={(date) => {
//                               const iso = date ? (date as Date).toISOString().split("T")[0] : "";
//                               field.onChange(iso);
//                               handleChange(index, { target: { name: "startDate", value: iso } });
//                             }}
//                             dateFormat="yyyy-MM-dd"
//                             placeholderText="Select a date"
//                             customInput={<DateInput />}
//                             isClearable
//                           />
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />

//                   {/* End Date (right) - label above input */}
//                   <FormField
//                     control={form.control}
//                     name={`education.${index}.endDate` as const}
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel className="text-slate-700 font-semibold text-md">End Date:</FormLabel>
//                         <FormControl>
//                           <DatePicker
//                             selected={parseDateOrNull(field.value)}
//                             onChange={(date) => {
//                               const iso = date ? (date as Date).toISOString().split("T")[0] : "";
//                               field.onChange(iso);
//                               handleChange(index, { target: { name: "endDate", value: iso } });
//                             }}
//                             dateFormat="yyyy-MM-dd"
//                             placeholderText="Select a date"
//                             customInput={<DateInput />}
//                             isClearable
//                           />
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />

//                   {/* Description (full width) */}
//                   <FormField
//                     control={form.control}
//                     name={`education.${index}.description` as const}
//                     render={({ field }) => (
//                       <FormItem className="col-span-2">
//                         <div className="flex justify-between items-end">
//                           <FormLabel className="text-slate-700 font-semibold text-md">Description:</FormLabel>
//                           <Button
//                             variant="outline"
//                             onClick={() => generateEducationDescriptionFromAI(index)}
//                             type="button"
//                             size="sm"
//                             className="border-primary text-primary flex gap-2"
//                             disabled={isAiLoading}
//                           >
//                             {isAiLoading && currentAiIndex === index ? <Loader2 size={16} className="animate-spin" /> : <Brain className="h-4 w-4" />}
//                             Generate from AI
//                           </Button>
//                         </div>
//                         <FormControl>
//                           <Textarea
//                             {...field}
//                             value={String(field.value ?? "")}
//                             onChange={(e) => {
//                               field.onChange(e);
//                               handleChange(index, e);
//                             }}
//                             rows={5}
//                           />
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />

//                   {/* CGPA verification message (full width) */}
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
