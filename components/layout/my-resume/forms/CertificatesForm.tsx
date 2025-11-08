// "use client";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { useToast } from "@/components/ui/use-toast";
// import { addCertificatesToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Loader2, Minus, Plus } from "lucide-react";
// import React, { useState } from "react";
// import { useForm, useFieldArray } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { CertificatesValidationSchema } from "@/lib/validations/resume";
// import { certificateFields } from "@/lib/fields";
// import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
// import { z } from "zod";

// type T = z.infer<typeof CertificatesValidationSchema>;

// const CertificatesForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(false);

//   const form = useForm<T>({
//     resolver: zodResolver(CertificatesValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       certificates: formData?.certificates?.length > 0 ? formData.certificates : [{ certificateName: "", organization: "", year: "", description: "" }],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({ control: form.control, name: "certificates" });

//   const handleChange = (index: number, e: any) => {
//     const { name, value } = e.target;
//     const newEntries = form.getValues("certificates").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "certificates", value: newEntries } });
//   };

//   const AddNew = () => {
//     append({ certificateName: "", organization: "", year: "", description: "" });
//     handleInputChange({ target: { name: "certificates", value: form.getValues("certificates") } });
//   };

//   const Remove = (index: number) => {
//     remove(index);
//     handleInputChange({ target: { name: "certificates", value: form.getValues("certificates") } });
//   };

//   const onSave = async (data: T) => {
//     setIsLoading(true);
//     const result = await addCertificatesToResume(params.id, data.certificates);
//     if (result.success) {
//       toast({ title: "Information saved.", description: "Certificates updated successfully." });
//       handleInputChange({ target: { name: "certificates", value: data.certificates } });
//     } else {
//       toast({ title: "Uh Oh!", description: result?.error, variant: "destructive" });
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//       <h2 className="text-lg font-semibold">Certificates</h2>
//       <p className="mt-1 text-sm text-slate-500">Add any certifications you've earned</p>

//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//           {fields.map((item, index) => (
//             <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//               {certificateFields.map((config) => (
//                 <FormField key={String(config.name)} control={form.control} name={`certificates.${index}.${String(config.name)}` as any}
//                   render={({ field }) => (
//                     <FormItem className={config.colSpan || ""}>
//                       <FormLabel className="text-slate-700 font-semibold">{config.label}:</FormLabel>
//                       <FormControl>
//                         {config.type === "textarea" ? (
//                           <Textarea {...field} rows={5} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                         ) : (
//                           <Input {...field} value={field.value as any || ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                         )}
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />
//               ))}
//             </div>
//           ))}

//           <div className="mt-3 flex justify-between">
//             <div className="flex gap-2">
//               <Button variant="outline" onClick={AddNew} type="button"><Plus className="mr-2" /> Add More</Button>
//               <Button variant="outline" onClick={() => Remove(fields.length - 1)} type="button"><Minus className="mr-2" /> Remove</Button>
//             </div>
//             <Button type="submit" className="bg-primary-700 text-white" disabled={!form.formState.isValid || isLoading}>
//               {isLoading ? <><Loader2 className="animate-spin" /> Saving</> : "Save"}
//             </Button>
//           </div>
//         </form>
//       </Form>
//     </div>
//   );
// };

// export default CertificatesForm;



// "use client";

// import { Button } from "@/components/ui/button";
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { useToast } from "@/components/ui/use-toast";
// import DatePicker from "@/components/common/DatePicker";
// import { generateAISectionDescription } from "@/lib/actions/gemini.actions";
// import { addCertificatesToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useState } from "react";
// import { useFieldArray, useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { CertificatesValidationSchema } from "@/lib/validations/resume";

// type Values = z.infer<typeof CertificatesValidationSchema>;

// const CertificatesForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);

//   const form = useForm<Values>({
//     resolver: zodResolver(CertificatesValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       certificates: formData?.certificates?.length > 0 ? formData.certificates : [{ certificateName: "", organization: "", year: "", description: "" }],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({ control: form.control, name: "certificates" });

//   const handleChange = (index: number, e: any) => {
//     const { name, value } = e.target;
//     const newEntries = form.getValues("certificates").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "certificates", value: newEntries } });
//   };

//   async function handleGenerateAI(index: number) {
//     const p = form.getValues("certificates")[index];
//     if (!p?.certificateName) {
//       toast({ title: "Missing info", description: "Enter certificate name to generate.", variant: "destructive" });
//       return;
//     }
//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const prompt = `Certificate: ${p.certificateName}${p.organization ? ` from ${p.organization}` : ""}. Write a short 2-line description suitable for a resume.`;
//       const text = await generateAISectionDescription(prompt);
//       form.setValue(`certificates.${index}.description`, text, { shouldValidate: true });
//       handleInputChange({ target: { name: "certificates", value: form.getValues("certificates") } });
//       toast({ title: "AI generated" });
//     } catch (err: any) {
//       toast({ title: "AI error", description: err?.message ?? "Failed", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//       setCurrentAiIndex(null);
//     }
//   }

//   const Add = () => { append({ certificateName: "", organization: "", year: "", description: "" }); handleInputChange({ target: { name: "certificates", value: form.getValues("certificates") } }); };
//   const Remove = (index: number) => { remove(index); handleInputChange({ target: { name: "certificates", value: form.getValues("certificates") } }); };

//   const onSave = async (data: Values) => {
//     setIsLoading(true);
//     const result = await addCertificatesToResume(params.id, data.certificates);
//     if (result.success) {
//       toast({ title: "Saved", description: "Certificates updated." });
//       handleInputChange({ target: { name: "certificates", value: data.certificates } });
//     } else {
//       toast({ title: "Error", description: result?.error, variant: "destructive" });
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//       <h2 className="text-lg font-semibold">Certificates</h2>
//       <p className="text-sm text-slate-500">Add certificates and courses</p>

//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//           {fields.map((item, index) => (
//             <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-4 rounded-lg">
//               <FormField name={`certificates.${index}.certificateName`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>Name:</FormLabel><FormControl><Input {...field} onChange={(e)=>{field.onChange(e); handleChange(index, e);}}/></FormControl></FormItem>
//               )} />
//               <FormField name={`certificates.${index}.organization`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>Organization:</FormLabel><FormControl><Input {...field} onChange={(e)=>{field.onChange(e); handleChange(index, e);}}/></FormControl></FormItem>
//               )} />

//               <FormField name={`certificates.${index}.year`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>Year:</FormLabel><FormControl><DatePicker value={field.value} onChange={(v)=>{field.onChange(v); handleChange(index, { target: { name: "year", value: v } });}} showMonthYearPicker={true} /></FormControl></FormItem>
//               )} />

//               <FormField name={`certificates.${index}.description`} control={form.control} render={({ field }) => (
//                 <FormItem className="col-span-2">
//                   <div className="flex justify-between items-end">
//                     <FormLabel>Description:</FormLabel>
//                     <Button variant="outline" size="sm" onClick={() => handleGenerateAI(index)} disabled={isAiLoading}>
//                       {isAiLoading && currentAiIndex === index ? <Loader2 className="animate-spin" /> : <Brain />} Generate from AI
//                     </Button>
//                   </div>
//                   <FormControl><Textarea {...field} onChange={(e)=>{field.onChange(e); handleChange(index, e);}} rows={4} /></FormControl>
//                 </FormItem>
//               )} />
//             </div>
//           ))}

//           <div className="flex justify-between mt-3">
//             <div className="flex gap-2">
//               <Button variant="outline" onClick={Add} type="button"><Plus /> Add More</Button>
//               <Button variant="outline" onClick={() => Remove(fields.length - 1)} type="button"><Minus /> Remove</Button>
//             </div>
//             <Button type="submit" className="bg-primary-700 text-white" disabled={isLoading || !form.formState.isValid}>{isLoading ? "Saving..." : "Save"}</Button>
//           </div>
//         </form>
//       </Form>
//     </div>
//   );
// };

// export default CertificatesForm;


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
// import DatePicker from "@/components/common/DatePicker";
// import { generateAISectionDescription } from "@/lib/actions/gemini.actions";
// import { addCertificatesToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useRef, useState, useEffect } from "react";
// import { useFieldArray, useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { CertificatesValidationSchema } from "@/lib/validations/resume";

// /**
//  * NOTE:
//  * CertificatesValidationSchema (your zod schema) expects `year` field.
//  * Here we support startDate/endDate (more flexible) while still keeping compatibility.
//  * We type the form as `any` to allow additional fields like startDate/endDate without TypeScript errors.
//  */

// type Values = any;

// const CertificatesForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const listRef = useRef<HTMLDivElement | null>(null);

//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);
//   const [aiGeneratedList, setAiGeneratedList] = useState<any[]>([]);

//   const form = useForm<Values>({
//     resolver: zodResolver(CertificatesValidationSchema) as any,
//     mode: "onChange",
//     defaultValues: {
//       certificates:
//         formData?.certificates?.length > 0
//           ? formData.certificates.map((c: any) => ({
//               certificateName: c.certificateName ?? "",
//               organization: c.organization ?? "",
//               year: c.year ?? "",
//               // accept older startDate/endDate if present
//               startDate: c.startDate ?? c.year ?? "",
//               endDate: c.endDate ?? "",
//               description: c.description ?? "",
//             }))
//           : [
//               {
//                 certificateName: "",
//                 organization: "",
//                 year: "",
//                 startDate: "",
//                 endDate: "",
//                 description: "",
//               },
//             ],
//     },
//   });

//   const { control, handleSubmit, getValues, setValue, formState } = form;

//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: "certificates",
//   });

//   useEffect(() => {
//     // keep FormProvider in sync when the form initially loads values from resume
//     handleInputChange({
//       target: { name: "certificates", value: getValues("certificates") },
//     });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const handleChange = (index: number, e: any) => {
//     const { name, value } = e?.target ?? { name: undefined, value: undefined };
//     const arr = getValues("certificates").slice();
//     if (typeof name !== "undefined") {
//       arr[index] = { ...arr[index], [name]: value };
//     }
//     // if date picker calls directly with value string (not event)
//     if (typeof e === "string") {
//       // caller should pass property name separately in that case
//     }
//     handleInputChange({ target: { name: "certificates", value: arr } });
//   };

//   const Add = () => {
//     append({ certificateName: "", organization: "", year: "", startDate: "", endDate: "", description: "" });
//     handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });
//   };

//   const Remove = (index: number) => {
//     remove(index);
//     handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });
//   };

//   async function handleGenerateAI(index: number) {
//     const p = getValues("certificates")[index];
//     if (!p?.certificateName) {
//       toast({ title: "Missing info", description: "Enter certificate name to generate.", variant: "destructive" });
//       return;
//     }

//     setCurrentAiIndex(index);
//     setIsAiLoading(true);

//     try {
//       const prompt = `Certificate: ${p.certificateName}${p.organization ? ` from ${p.organization}` : ""}. Write a concise 2-4 line resume-ready description highlighting the significance and skills gained. Return plain text.`;
//       const text = await generateAISectionDescription(prompt);

//       // text may be plain string. set it as description
//       setValue(`certificates.${index}.description`, text, { shouldValidate: true });
//       handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });

//       // store a small suggestions list for UI (optional)
//       setAiGeneratedList([{ description: text }]);
//       setTimeout(() => {
//         listRef?.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
//       }, 80);

//       toast({ title: "AI generated", description: "Description inserted" });
//     } catch (err: any) {
//       toast({ title: "AI error", description: err?.message ?? "Failed to generate", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//       setCurrentAiIndex(null);
//     }
//   }

//   const onSave = async (data: Values) => {
//     setIsLoading(true);
//     try {
//       // Some schema expects `year`. If startDate provided (yyyy-mm or yyyy-mm-dd),
//       // attempt to derive year for backward compatibility before saving.
//       const payload = (data.certificates || []).map((c: any) => {
//         const copy = { ...c };
//         // prefer explicit year field
//         if (!copy.year) {
//           // if startDate exists, extract year
//           if (copy.startDate) {
//             const yearMatch = String(copy.startDate).slice(0, 4);
//             if (/^\d{4}$/.test(yearMatch)) copy.year = yearMatch;
//           }
//         }
//         // persist startDate/endDate as extra fields as well
//         return copy;
//       });

//       const result = await addCertificatesToResume(params.id, payload);
//       if (result.success) {
//         toast({ title: "Saved", description: "Certificates updated." });
//         handleInputChange({ target: { name: "certificates", value: payload } });
//       } else {
//         toast({ title: "Error", description: result?.error ?? "Save failed", variant: "destructive" });
//       }
//     } catch (err: any) {
//       toast({ title: "Error", description: err?.message ?? "Something went wrong", variant: "destructive" });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//       <h2 className="text-lg font-semibold">Certificates</h2>
//       <p className="text-sm text-slate-500">Add certificates and courses (you can provide start & end month/year)</p>

//       <Form {...form}>
//         <form onSubmit={handleSubmit(onSave)} className="mt-5">
//           {fields.map((item, index) => (
//             <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-4 rounded-lg">
//               {/* Certificate Name */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.certificateName`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Name:</FormLabel>
//                     <FormControl>
//                       <Input
//                         {...field}
//                         onChange={(e) => {
//                           field.onChange(e);
//                           handleChange(index, e);
//                         }}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* Organization */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.organization`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Organization:</FormLabel>
//                     <FormControl>
//                       <Input
//                         {...field}
//                         onChange={(e) => {
//                           field.onChange(e);
//                           handleChange(index, e);
//                         }}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* Start Date (month-year picker) */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.startDate`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Start Date:</FormLabel>
//                     <FormControl>
//                       <DatePicker
//                         value={field.value}
//                         onChange={(v: string) => {
//                           field.onChange(v);
//                           // update local copy and underlying resume context
//                           const arr = getValues("certificates");
//                           arr[index] = { ...arr[index], startDate: v };
//                           handleInputChange({ target: { name: "certificates", value: arr } });
//                         }}
//                         showMonthYearPicker={true}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* End Date (month-year picker) */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.endDate`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>End Date:</FormLabel>
//                     <FormControl>
//                       <DatePicker
//                         value={field.value}
//                         onChange={(v: string) => {
//                           field.onChange(v);
//                           const arr = getValues("certificates");
//                           arr[index] = { ...arr[index], endDate: v };
//                           handleInputChange({ target: { name: "certificates", value: arr } });
//                         }}
//                         showMonthYearPicker={true}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* Description - full width */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.description`}
//                 render={({ field }) => (
//                   <FormItem className="col-span-2">
//                     <div className="flex justify-between items-end">
//                       <FormLabel>Description:</FormLabel>
//                       <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={() => handleGenerateAI(index)}
//                         type="button"
//                         disabled={isAiLoading}
//                         className="border-primary text-primary flex gap-2"
//                       >
//                         {isAiLoading && currentAiIndex === index ? <Loader2 size={14} className="animate-spin" /> : <Brain className="h-4 w-4" />}
//                         Generate from AI
//                       </Button>
//                     </div>
//                     <FormControl>
//                       <Textarea
//                         {...field}
//                         rows={4}
//                         onChange={(e) => {
//                           field.onChange(e);
//                           handleChange(index, e);
//                         }}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//             </div>
//           ))}

//           <div className="mt-3 flex gap-2 justify-between">
//             <div className="flex gap-2">
//               <Button variant="outline" onClick={Add} type="button" className="text-primary">
//                 <Plus className="size-4 mr-2" /> Add More
//               </Button>
//               <Button variant="outline" onClick={() => Remove(fields.length - 1)} type="button" className="text-primary">
//                 <Minus className="size-4 mr-2" /> Remove
//               </Button>
//             </div>

//             <Button type="submit" disabled={isLoading || !formState.isValid} className="bg-primary-700 hover:bg-primary-800 text-white">
//               {isLoading ? (
//                 <>
//                   <Loader2 size={20} className="animate-spin" /> &nbsp; Saving
//                 </>
//               ) : (
//                 "Save"
//               )}
//             </Button>
//           </div>
//         </form>
//       </Form>

//       {/* Optional: show AI suggestions below */}
//       {aiGeneratedList.length > 0 && (
//         <div className="my-5" ref={listRef}>
//           <h2 className="font-bold text-lg">AI Suggestions</h2>
//           {aiGeneratedList.map((it: any, idx: number) => (
//             <div
//               key={idx}
//               className="p-5 shadow-lg my-4 rounded-lg border-t-2 cursor-pointer"
//               onClick={() => {
//                 if (typeof currentAiIndex === "number") {
//                   setValue(`certificates.${currentAiIndex}.description`, it.description || it);
//                   handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });
//                 }
//               }}
//             >
//               <p className="text-justify text-gray-600">{it.description || it}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default CertificatesForm;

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
// import DatePicker from "@/components/common/DatePicker";
// import { generateAISectionDescription } from "@/lib/actions/gemini.actions";
// import { addCertificatesToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useRef, useState, useEffect } from "react";
// import { useFieldArray, useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { CertificatesValidationSchema } from "@/lib/validations/resume";

// /**
//  * NOTE:
//  * CertificatesValidationSchema (your zod schema) expects `year` field.
//  * Here we support startDate/endDate (more flexible) while still keeping compatibility.
//  * We type the form as `any` to allow additional fields like startDate/endDate without TypeScript errors.
//  */

// type Values = any;

// const CertificatesForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const listRef = useRef<HTMLDivElement | null>(null);

//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);
//   const [aiGeneratedList, setAiGeneratedList] = useState<any[]>([]);

//   const form = useForm<Values>({
//     resolver: zodResolver(CertificatesValidationSchema) as any,
//     mode: "onChange",
//     defaultValues: {
//       certificates:
//         formData?.certificates?.length > 0
//           ? formData.certificates.map((c: any) => ({
//               certificateName: c.certificateName ?? "",
//               organization: c.organization ?? "",
//               year: c.year ?? "",
//               // accept older startDate/endDate if present
//               startDate: c.startDate ?? c.year ?? "",
//               endDate: c.endDate ?? "",
//               description: c.description ?? "",
//             }))
//           : [
//               {
//                 certificateName: "",
//                 organization: "",
//                 year: "",
//                 startDate: "",
//                 endDate: "",
//                 description: "",
//               },
//             ],
//     },
//   });

//   const { control, handleSubmit, getValues, setValue, formState } = form;

//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: "certificates",
//   });

//   useEffect(() => {
//     // keep FormProvider in sync when the form initially loads values from resume
//     handleInputChange({
//       target: { name: "certificates", value: getValues("certificates") },
//     });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const handleChange = (index: number, e: any) => {
//     const { name, value } = e?.target ?? { name: undefined, value: undefined };
//     const arr = getValues("certificates").slice();
//     if (typeof name !== "undefined") {
//       arr[index] = { ...arr[index], [name]: value };
//     }
//     // if date picker calls directly with value string (not event)
//     if (typeof e === "string") {
//       // caller should pass property name separately in that case
//     }
//     handleInputChange({ target: { name: "certificates", value: arr } });
//   };

//   const Add = () => {
//     append({ certificateName: "", organization: "", year: "", startDate: "", endDate: "", description: "" });
//     handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });
//   };

//   const Remove = (index: number) => {
//     remove(index);
//     handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });
//   };

//   async function handleGenerateAI(index: number) {
//     const p = getValues("certificates")[index];
//     if (!p?.certificateName) {
//       toast({ title: "Missing info", description: "Enter certificate name to generate.", variant: "destructive" });
//       return;
//     }

//     setCurrentAiIndex(index);
//     setIsAiLoading(true);

//     try {
//       const prompt = `Certificate: ${p.certificateName}${p.organization ? ` from ${p.organization}` : ""}. Write a concise 2-4 line resume-ready description highlighting the significance and skills gained. Return plain text.`;
//       const text = await generateAISectionDescription(prompt);

//       // text may be plain string. set it as description
//       setValue(`certificates.${index}.description`, text, { shouldValidate: true });
//       handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });

//       // store a small suggestions list for UI (optional)
//       setAiGeneratedList([{ description: text }]);
//       setTimeout(() => {
//         listRef?.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
//       }, 80);

//       toast({ title: "AI generated", description: "Description inserted" });
//     } catch (err: any) {
//       toast({ title: "AI error", description: err?.message ?? "Failed to generate", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//       setCurrentAiIndex(null);
//     }
//   }

//   const onSave = async (data: Values) => {
//     setIsLoading(true);
//     try {
//       // Some schema expects `year`. If startDate provided (yyyy-mm or yyyy-mm-dd),
//       // attempt to derive year for backward compatibility before saving.
//       const payload = (data.certificates || []).map((c: any) => {
//         const copy = { ...c };
//         // prefer explicit year field
//         if (!copy.year) {
//           // if startDate exists, extract year
//           if (copy.startDate) {
//             const yearMatch = String(copy.startDate).slice(0, 4);
//             if (/^\d{4}$/.test(yearMatch)) copy.year = yearMatch;
//           }
//         }
//         // persist startDate/endDate as extra fields as well
//         return copy;
//       });

//       const result = await addCertificatesToResume(params.id, payload);
//       if (result.success) {
//         toast({ title: "Saved", description: "Certificates updated." });
//         handleInputChange({ target: { name: "certificates", value: payload } });
//       } else {
//         toast({ title: "Error", description: result?.error ?? "Save failed", variant: "destructive" });
//       }
//     } catch (err: any) {
//       toast({ title: "Error", description: err?.message ?? "Something went wrong", variant: "destructive" });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//       <h2 className="text-lg font-semibold">Certificates</h2>
//       <p className="text-sm text-slate-500">Add certificates and courses (you can provide start & end month/year)</p>

//       <Form {...form}>
//         <form onSubmit={handleSubmit(onSave)} className="mt-5">
//           {fields.map((item, index) => (
//             <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-4 rounded-lg">
//               {/* Certificate Name */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.certificateName`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Name:</FormLabel>
//                     <FormControl>
//                       <Input
//                         {...field}
//                         onChange={(e) => {
//                           field.onChange(e);
//                           handleChange(index, e);
//                         }}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* Organization */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.organization`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Organization:</FormLabel>
//                     <FormControl>
//                       <Input
//                         {...field}
//                         onChange={(e) => {
//                           field.onChange(e);
//                           handleChange(index, e);
//                         }}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* Start Date (month-year picker) */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.startDate`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Start Date:</FormLabel>
//                     <FormControl>
//                       <DatePicker
//                         value={field.value}
//                         onChange={(v: string) => {
//                           field.onChange(v);
//                           // update local copy and underlying resume context
//                           const arr = getValues("certificates");
//                           arr[index] = { ...arr[index], startDate: v };
//                           handleInputChange({ target: { name: "certificates", value: arr } });
//                         }}
//                         showMonthYearPicker={true}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* End Date (month-year picker) */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.endDate`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>End Date:</FormLabel>
//                     <FormControl>
//                       <DatePicker
//                         value={field.value}
//                         onChange={(v: string) => {
//                           field.onChange(v);
//                           const arr = getValues("certificates");
//                           arr[index] = { ...arr[index], endDate: v };
//                           handleInputChange({ target: { name: "certificates", value: arr } });
//                         }}
//                         showMonthYearPicker={true}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* Description - full width */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.description`}
//                 render={({ field }) => (
//                   <FormItem className="col-span-2">
//                     <div className="flex justify-between items-end">
//                       <FormLabel>Description:</FormLabel>
//                       <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={() => handleGenerateAI(index)}
//                         type="button"
//                         disabled={isAiLoading}
//                         className="border-primary text-primary flex gap-2"
//                       >
//                         {isAiLoading && currentAiIndex === index ? <Loader2 size={14} className="animate-spin" /> : <Brain className="h-4 w-4" />}
//                         Generate from AI
//                       </Button>
//                     </div>
//                     <FormControl>
//                       <Textarea
//                         {...field}
//                         rows={4}
//                         onChange={(e) => {
//                           field.onChange(e);
//                           handleChange(index, e);
//                         }}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//             </div>
//           ))}

//           <div className="mt-3 flex gap-2 justify-between">
//             <div className="flex gap-2">
//               <Button variant="outline" onClick={Add} type="button" className="text-primary">
//                 <Plus className="size-4 mr-2" /> Add More
//               </Button>
//               <Button variant="outline" onClick={() => Remove(fields.length - 1)} type="button" className="text-primary">
//                 <Minus className="size-4 mr-2" /> Remove
//               </Button>
//             </div>

//             <Button type="submit" disabled={isLoading || !formState.isValid} className="bg-primary-700 hover:bg-primary-800 text-white">
//               {isLoading ? (
//                 <>
//                   <Loader2 size={20} className="animate-spin" /> &nbsp; Saving
//                 </>
//               ) : (
//                 "Save"
//               )}
//             </Button>
//           </div>
//         </form>
//       </Form>

//       {/* Optional: show AI suggestions below */}
//       {aiGeneratedList.length > 0 && (
//         <div className="my-5" ref={listRef}>
//           <h2 className="font-bold text-lg">AI Suggestions</h2>
//           {aiGeneratedList.map((it: any, idx: number) => (
//             <div
//               key={idx}
//               className="p-5 shadow-lg my-4 rounded-lg border-t-2 cursor-pointer"
//               onClick={() => {
//                 if (typeof currentAiIndex === "number") {
//                   setValue(`certificates.${currentAiIndex}.description`, it.description || it);
//                   handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });
//                 }
//               }}
//             >
//               <p className="text-justify text-gray-600">{it.description || it}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default CertificatesForm;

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
// // DatePicker removed here (we no longer use it for certificates)
// import { generateAISectionDescription } from "@/lib/actions/gemini.actions";
// import { addCertificatesToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useRef, useState, useEffect } from "react";
// import { useFieldArray, useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { CertificatesValidationSchema } from "@/lib/validations/resume";

// /**
//  * NOTE:
//  * CertificatesValidationSchema (your zod schema) expects `year` field.
//  * Here we support startDate/endDate (month-year via <input type="month">)
//  * while still keeping compatibility with `year`.
//  */

// type Values = any;

// const CertificatesForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const listRef = useRef<HTMLDivElement | null>(null);

//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);
//   const [aiGeneratedList, setAiGeneratedList] = useState<any[]>([]);

//   const form = useForm<Values>({
//     resolver: zodResolver(CertificatesValidationSchema) as any,
//     mode: "onChange",
//     defaultValues: {
//       certificates:
//         formData?.certificates?.length > 0
//           ? formData.certificates.map((c: any) => ({
//               certificateName: c.certificateName ?? "",
//               organization: c.organization ?? "",
//               year: c.year ?? "",
//               // accept older startDate/endDate if present
//               startDate: c.startDate ?? c.year ?? "",
//               endDate: c.endDate ?? "",
//               description: c.description ?? "",
//             }))
//           : [
//               {
//                 certificateName: "",
//                 organization: "",
//                 year: "",
//                 startDate: "",
//                 endDate: "",
//                 description: "",
//               },
//             ],
//     },
//   });

//   const { control, handleSubmit, getValues, setValue, formState } = form;

//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: "certificates",
//   });

//   useEffect(() => {
//     // keep FormProvider in sync when the form initially loads values from resume
//     handleInputChange({
//       target: { name: "certificates", value: getValues("certificates") },
//     });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const handleChange = (index: number, e: any) => {
//     const { name, value } = e?.target ?? { name: undefined, value: undefined };
//     const arr = getValues("certificates").slice();
//     if (typeof name !== "undefined") {
//       arr[index] = { ...arr[index], [name]: value };
//     }
//     handleInputChange({ target: { name: "certificates", value: arr } });
//   };

//   const Add = () => {
//     append({ certificateName: "", organization: "", year: "", startDate: "", endDate: "", description: "" });
//     handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });
//   };

//   const Remove = (index: number) => {
//     remove(index);
//     handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });
//   };

//   async function handleGenerateAI(index: number) {
//     const p = getValues("certificates")[index];
//     if (!p?.certificateName) {
//       toast({ title: "Missing info", description: "Enter certificate name to generate.", variant: "destructive" });
//       return;
//     }

//     setCurrentAiIndex(index);
//     setIsAiLoading(true);

//     try {
//       const prompt = `Certificate: ${p.certificateName}${p.organization ? ` from ${p.organization}` : ""}. Write a concise 2-4 line resume-ready description highlighting the significance and skills gained. Return plain text.`;
//       const text = await generateAISectionDescription(prompt);

//       // text may be plain string. set it as description
//       setValue(`certificates.${index}.description`, text, { shouldValidate: true });
//       handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });

//       // store a small suggestions list for UI (optional)
//       setAiGeneratedList([{ description: text }]);
//       setTimeout(() => {
//         listRef?.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
//       }, 80);

//       toast({ title: "AI generated", description: "Description inserted" });
//     } catch (err: any) {
//       toast({ title: "AI error", description: err?.message ?? "Failed to generate", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//       setCurrentAiIndex(null);
//     }
//   }

//   const onSave = async (data: Values) => {
//     setIsLoading(true);
//     try {
//       // Some schema expects `year`. If startDate provided (yyyy-mm or yyyy-mm-dd),
//       // attempt to derive year for backward compatibility before saving.
//       const payload = (data.certificates || []).map((c: any) => {
//         const copy = { ...c };
//         // prefer explicit year field
//         if (!copy.year) {
//           // if startDate exists, extract year
//           if (copy.startDate) {
//             const yearMatch = String(copy.startDate).slice(0, 4);
//             if (/^\d{4}$/.test(yearMatch)) copy.year = yearMatch;
//           }
//         }
//         // persist startDate/endDate as extra fields as well
//         return copy;
//       });

//       const result = await addCertificatesToResume(params.id, payload);
//       if (result.success) {
//         toast({ title: "Saved", description: "Certificates updated." });
//         handleInputChange({ target: { name: "certificates", value: payload } });
//       } else {
//         toast({ title: "Error", description: result?.error ?? "Save failed", variant: "destructive" });
//       }
//     } catch (err: any) {
//       toast({ title: "Error", description: err?.message ?? "Something went wrong", variant: "destructive" });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//       <h2 className="text-lg font-semibold">Certificates</h2>
//       <p className="text-sm text-slate-500">Add certificates and courses (use month/year pickers like Professional Experience)</p>

//       <Form {...form}>
//         <form onSubmit={handleSubmit(onSave)} className="mt-5">
//           {fields.map((item, index) => (
//             <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-4 rounded-lg">
//               {/* Certificate Name */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.certificateName`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Name:</FormLabel>
//                     <FormControl>
//                       <Input
//                         {...field}
//                         onChange={(e) => {
//                           field.onChange(e);
//                           handleChange(index, e);
//                         }}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* Organization */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.organization`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Organization:</FormLabel>
//                     <FormControl>
//                       <Input
//                         {...field}
//                         onChange={(e) => {
//                           field.onChange(e);
//                           handleChange(index, e);
//                         }}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* Start Date (match Professional Experience: month/year picker using input type="month") */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.startDate`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Start Date:</FormLabel>
//                     <FormControl>
//                       <Input
//                         {...field}
//                         type="month"
//                         value={field.value || ""}
//                         onChange={(e) => {
//                           field.onChange(e);
//                           // Update context copy
//                           handleChange(index, e);
//                         }}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* End Date (match Professional Experience: month/year picker using input type="month") */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.endDate`}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>End Date:</FormLabel>
//                     <FormControl>
//                       <Input
//                         {...field}
//                         type="month"
//                         value={field.value || ""}
//                         onChange={(e) => {
//                           field.onChange(e);
//                           handleChange(index, e);
//                         }}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* Description - full width */}
//               <FormField
//                 control={control}
//                 name={`certificates.${index}.description`}
//                 render={({ field }) => (
//                   <FormItem className="col-span-2">
//                     <div className="flex justify-between items-end">
//                       <FormLabel>Description:</FormLabel>
//                       <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={() => handleGenerateAI(index)}
//                         type="button"
//                         disabled={isAiLoading}
//                         className="border-primary text-primary flex gap-2"
//                       >
//                         {isAiLoading && currentAiIndex === index ? <Loader2 size={14} className="animate-spin" /> : <Brain className="h-4 w-4" />}
//                         Generate from AI
//                       </Button>
//                     </div>
//                     <FormControl>
//                       <Textarea
//                         {...field}
//                         rows={4}
//                         onChange={(e) => {
//                           field.onChange(e);
//                           handleChange(index, e);
//                         }}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//             </div>
//           ))}

//           <div className="mt-3 flex gap-2 justify-between">
//             <div className="flex gap-2">
//               <Button variant="outline" onClick={Add} type="button" className="text-primary">
//                 <Plus className="size-4 mr-2" /> Add More
//               </Button>
//               <Button variant="outline" onClick={() => Remove(fields.length - 1)} type="button" className="text-primary">
//                 <Minus className="size-4 mr-2" /> Remove
//               </Button>
//             </div>

//             <Button type="submit" disabled={isLoading || !formState.isValid} className="bg-primary-700 hover:bg-primary-800 text-white">
//               {isLoading ? (
//                 <>
//                   <Loader2 size={20} className="animate-spin" /> &nbsp; Saving
//                 </>
//               ) : (
//                 "Save"
//               )}
//             </Button>
//           </div>
//         </form>
//       </Form>

//       {/* Optional: show AI suggestions below */}
//       {aiGeneratedList.length > 0 && (
//         <div className="my-5" ref={listRef}>
//           <h2 className="font-bold text-lg">AI Suggestions</h2>
//           {aiGeneratedList.map((it: any, idx: number) => (
//             <div
//               key={idx}
//               className="p-5 shadow-lg my-4 rounded-lg border-t-2 cursor-pointer"
//               onClick={() => {
//                 if (typeof currentAiIndex === "number") {
//                   setValue(`certificates.${currentAiIndex}.description`, it.description || it);
//                   handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });
//                 }
//               }}
//             >
//               <p className="text-justify text-gray-600">{it.description || it}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default CertificatesForm;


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
import { generateAISectionDescription } from "@/lib/actions/gemini.actions";
import { addCertificatesToResume } from "@/lib/actions/resume.actions";
import { useFormContext } from "@/lib/context/FormProvider";
import { Brain, Loader2, Minus, Plus } from "lucide-react";
import React, { useRef, useState, useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CertificatesValidationSchema } from "@/lib/validations/resume";

type Values = any;

const CertificatesForm = ({ params }: { params: { id: string } }) => {
  const { formData, handleInputChange } = useFormContext();
  const { toast } = useToast();
  const listRef = useRef<HTMLDivElement | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);
  const [aiGeneratedList, setAiGeneratedList] = useState<any[]>([]);

  const form = useForm<Values>({
    resolver: zodResolver(CertificatesValidationSchema) as any,
    mode: "onChange",
    defaultValues: {
      certificates:
        formData?.certificates?.length > 0
          ? formData.certificates.map((c: any) => ({
              certificateName: c.certificateName ?? "",
              organization: c.organization ?? "",
              startDate: c.startDate ?? "",
              endDate: c.endDate ?? "",
              year: c.year ?? "",
              description: c.description ?? "",
            }))
          : [
              {
                certificateName: "",
                organization: "",
                startDate: "",
                endDate: "",
                year: "",
                description: "",
              },
            ],
    },
  });

  const { control, handleSubmit, getValues, setValue, formState } = form;

  const { fields, append, remove } = useFieldArray({
    control,
    name: "certificates",
  });

  useEffect(() => {
    handleInputChange({
      target: { name: "certificates", value: getValues("certificates") },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (index: number, e: any) => {
    const { name, value } = e.target;
    const arr = getValues("certificates").slice();
    arr[index] = { ...arr[index], [name]: value };
    handleInputChange({ target: { name: "certificates", value: arr } });
  };

  const Add = () => {
    append({
      certificateName: "",
      organization: "",
      startDate: "",
      endDate: "",
      year: "",
      description: "",
    });
    handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });
  };

  const Remove = (index: number) => {
    remove(index);
    handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });
  };

  async function handleGenerateAI(index: number) {
    const p = getValues("certificates")[index];
    if (!p?.certificateName) {
      toast({
        title: "Missing info",
        description: "Enter certificate name to generate.",
        variant: "destructive",
      });
      return;
    }

    setCurrentAiIndex(index);
    setIsAiLoading(true);

    try {
      const prompt = `Certificate: ${p.certificateName}${p.organization ? ` from ${p.organization}` : ""}. Write a concise 2–4 line resume-ready description highlighting key learnings.`;
      const text = await generateAISectionDescription(prompt);

      setValue(`certificates.${index}.description`, text, { shouldValidate: true });
      handleInputChange({ target: { name: "certificates", value: getValues("certificates") } });
      setAiGeneratedList([{ description: text }]);
      toast({ title: "AI generated", description: "Description added successfully." });
    } catch (err: any) {
      toast({ title: "AI error", description: err?.message ?? "Failed to generate", variant: "destructive" });
    } finally {
      setIsAiLoading(false);
      setCurrentAiIndex(null);
    }
  }

  const onSave = async (data: Values) => {
    setIsLoading(true);
    try {
      const result = await addCertificatesToResume(params.id, data.certificates);
      if (result.success) {
        toast({ title: "Saved", description: "Certificates updated." });
        handleInputChange({ target: { name: "certificates", value: data.certificates } });
      } else {
        toast({ title: "Error", description: result?.error ?? "Save failed", variant: "destructive" });
      }
    } catch (err: any) {
      toast({ title: "Error", description: err?.message ?? "Something went wrong", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
      <h2 className="text-lg font-semibold">Certificates</h2>
      <p className="text-sm text-slate-500">
        Add certificates and their start & end dates like professional experience
      </p>

      <Form {...form}>
        <form onSubmit={handleSubmit(onSave)} className="mt-5">
          {fields.map((item, index) => (
            <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-4 rounded-lg">
              {/* Certificate Name */}
              <FormField
                control={control}
                name={`certificates.${index}.certificateName`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Certificate Name:</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        onChange={(e) => {
                          field.onChange(e);
                          handleChange(index, e);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Organization */}
              <FormField
                control={control}
                name={`certificates.${index}.organization`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Organization:</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        onChange={(e) => {
                          field.onChange(e);
                          handleChange(index, e);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Start Date (same as Professional Experience style) */}
              <FormField
                control={control}
                name={`certificates.${index}.startDate`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Start Date:</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="date"
                        placeholder="dd-mm-yyyy"
                        value={field.value || ""}
                        onChange={(e) => {
                          field.onChange(e);
                          handleChange(index, e);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* End Date (same as Professional Experience style) */}
              <FormField
                control={control}
                name={`certificates.${index}.endDate`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>End Date:</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="date"
                        placeholder="dd-mm-yyyy"
                        value={field.value || ""}
                        onChange={(e) => {
                          field.onChange(e);
                          handleChange(index, e);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Description */}
              <FormField
                control={control}
                name={`certificates.${index}.description`}
                render={({ field }) => (
                  <FormItem className="col-span-2">
                    <div className="flex justify-between items-end">
                      <FormLabel>Description:</FormLabel>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleGenerateAI(index)}
                        type="button"
                        disabled={isAiLoading}
                        className="border-primary text-primary flex gap-2"
                      >
                        {isAiLoading && currentAiIndex === index ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          <Brain className="h-4 w-4" />
                        )}
                        Generate from AI
                      </Button>
                    </div>
                    <FormControl>
                      <Textarea
                        {...field}
                        rows={4}
                        onChange={(e) => {
                          field.onChange(e);
                          handleChange(index, e);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          ))}

          <div className="mt-3 flex gap-2 justify-between">
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={Add}
                type="button"
                className="text-primary"
              >
                <Plus className="size-4 mr-2" /> Add More
              </Button>
              <Button
                variant="outline"
                onClick={() => Remove(fields.length - 1)}
                type="button"
                className="text-primary"
              >
                <Minus className="size-4 mr-2" /> Remove
              </Button>
            </div>

            <Button
              type="submit"
              disabled={isLoading || !formState.isValid}
              className="bg-primary-700 hover:bg-primary-800 text-white"
            >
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

      {/* AI Suggestions */}
      {aiGeneratedList.length > 0 && (
        <div className="my-5" ref={listRef}>
          <h2 className="font-bold text-lg">AI Suggestions</h2>
          {aiGeneratedList.map((it: any, idx: number) => (
            <div
              key={idx}
              className="p-5 shadow-lg my-4 rounded-lg border-t-2 cursor-pointer"
              onClick={() => {
                if (typeof currentAiIndex === "number") {
                  setValue(`certificates.${currentAiIndex}.description`, it.description || it);
                  handleInputChange({
                    target: { name: "certificates", value: getValues("certificates") },
                  });
                }
              }}
            >
              <p className="text-justify text-gray-600">
                {it.description || it}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CertificatesForm;
