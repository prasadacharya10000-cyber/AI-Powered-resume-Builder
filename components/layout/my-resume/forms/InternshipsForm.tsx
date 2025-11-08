// "use client";

// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Input } from "@/components/ui/input";
// import { useToast } from "@/components/ui/use-toast";
// import { addInternshipsToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Loader2, Minus, Plus } from "lucide-react";
// import React, { useState } from "react";
// import { useForm, useFieldArray } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { InternshipsValidationSchema } from "@/lib/validations/resume";
// import { internshipFields } from "@/lib/fields";
// import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
// import { z } from "zod";

// type T = z.infer<typeof InternshipsValidationSchema>;

// const InternshipsForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(false);

//   const form = useForm<T>({
//     resolver: zodResolver(InternshipsValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       internships: formData?.internships?.length > 0 ? formData.internships : [{ role: "", companyName: "", city: "", startDate: "", endDate: "", description: "" }],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({ control: form.control, name: "internships" });

//   const handleChange = (index: number, e: any) => {
//     const { name, value } = e.target;
//     const newEntries = form.getValues("internships").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "internships", value: newEntries } });
//   };

//   const AddNew = () => {
//     append({ role: "", companyName: "", city: "", startDate: "", endDate: "", description: "" });
//     handleInputChange({ target: { name: "internships", value: form.getValues("internships") } });
//   };

//   const Remove = (index: number) => {
//     remove(index);
//     handleInputChange({ target: { name: "internships", value: form.getValues("internships") } });
//   };

//   const onSave = async (data: T) => {
//     setIsLoading(true);
//     const result = await addInternshipsToResume(params.id, data.internships);
//     if (result.success) {
//       toast({ title: "Information saved.", description: "Internships updated successfully." });
//       handleInputChange({ target: { name: "internships", value: data.internships } });
//     } else {
//       toast({ title: "Uh Oh!", description: result?.error, variant: "destructive" });
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//       <h2 className="text-lg font-semibold">Internships</h2>
//       <p className="mt-1 text-sm text-slate-500">Add internship experiences</p>
//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//           {fields.map((item, index) => (
//             <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//               {internshipFields.map((config) => (
//                 <FormField key={String(config.name)} control={form.control} name={`internships.${index}.${String(config.name)}` as any}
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

// export default InternshipsForm;



// "use client";

// import { Button } from "@/components/ui/button";
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { useToast } from "@/components/ui/use-toast";
// import DatePicker from "@/components/common/DatePicker";
// import { generateAISectionDescription } from "@/lib/actions/gemini.actions";
// import { addInternshipsToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useState } from "react";
// import { useFieldArray, useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { InternshipsValidationSchema } from "@/lib/validations/resume";

// type Values = z.infer<typeof InternshipsValidationSchema>;

// const InternshipsForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);

//   const form = useForm<Values>({
//     resolver: zodResolver(InternshipsValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       internships: formData?.internships?.length > 0 ? formData.internships : [{ role: "", companyName: "", city: "", startDate: "", endDate: "", description: "" }],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({ control: form.control, name: "internships" });

//   const handleChange = (index: number, e: any) => {
//     const { name, value } = e.target;
//     const newEntries = form.getValues("internships").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "internships", value: newEntries } });
//   };

//   async function handleGenerateAI(index: number) {
//     const p = form.getValues("internships")[index];
//     if (!p?.role || !p?.companyName) {
//       toast({ title: "Missing info", description: "Enter role and company to generate.", variant: "destructive" });
//       return;
//     }
//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const prompt = `Internship: ${p.role} at ${p.companyName}. Location: ${p.city || "N/A"}. Describe responsibilities and achievements in 3 short lines for resume.`;
//       const text = await generateAISectionDescription(prompt);
//       form.setValue(`internships.${index}.description`, text, { shouldValidate: true });
//       handleInputChange({ target: { name: "internships", value: form.getValues("internships") } });
//       toast({ title: "AI generated" });
//     } catch (err: any) {
//       toast({ title: "AI error", description: err?.message ?? "Failed", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//       setCurrentAiIndex(null);
//     }
//   }

//   const Add = () => { append({ role: "", companyName: "", city: "", startDate: "", endDate: "", description: "" }); handleInputChange({ target: { name: "internships", value: form.getValues("internships") } }); };
//   const Remove = (index: number) => { remove(index); handleInputChange({ target: { name: "internships", value: form.getValues("internships") } }); };

//   const onSave = async (data: Values) => {
//     setIsLoading(true);
//     const result = await addInternshipsToResume(params.id, data.internships);
//     if (result.success) {
//       toast({ title: "Saved", description: "Internships updated." });
//       handleInputChange({ target: { name: "internships", value: data.internships } });
//     } else {
//       toast({ title: "Error", description: result?.error, variant: "destructive" });
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//       <h2 className="text-lg font-semibold">Internships</h2>
//       <p className="text-sm text-slate-500">Add internship details</p>

//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//           {fields.map((item, index) => (
//             <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-4 rounded-lg">
//               <FormField name={`internships.${index}.role`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>Role:</FormLabel><FormControl><Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} /></FormControl><FormMessage/></FormItem>
//               )} />
//               <FormField name={`internships.${index}.companyName`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>Company:</FormLabel><FormControl><Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} /></FormControl><FormMessage/></FormItem>
//               )} />

//               <FormField name={`internships.${index}.city`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>City:</FormLabel><FormControl><Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} /></FormControl></FormItem>
//               )} />
//               <FormField name={`internships.${index}.startDate`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>Start Date:</FormLabel><FormControl><DatePicker value={field.value} onChange={(v) => { field.onChange(v); handleChange(index, { target: { name: "startDate", value: v } }); }} /></FormControl></FormItem>
//               )} />

//               <FormField name={`internships.${index}.endDate`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>End Date:</FormLabel><FormControl><DatePicker value={field.value} onChange={(v) => { field.onChange(v); handleChange(index, { target: { name: "endDate", value: v } }); }} /></FormControl></FormItem>
//               )} />

//               <FormField name={`internships.${index}.description`} control={form.control} render={({ field }) => (
//                 <FormItem className="col-span-2">
//                   <div className="flex justify-between items-end">
//                     <FormLabel>Description:</FormLabel>
//                     <Button variant="outline" size="sm" onClick={() => handleGenerateAI(index)} disabled={isAiLoading}>
//                       {isAiLoading && currentAiIndex === index ? <Loader2 className="animate-spin" /> : <Brain />} Generate from AI
//                     </Button>
//                   </div>
//                   <FormControl><Textarea {...field} onChange={(e)=>{field.onChange(e); handleChange(index, e);}} rows={5} /></FormControl>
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

// export default InternshipsForm;
// "use client";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import DatePickerWithIcon from "@/components/common/DatePickerWithIcon";
// import { useToast } from "@/components/ui/use-toast";
// import { generateAISectionDescription } from "@/lib/actions/gemini.actions";
// import { addInternshipsToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useRef, useState } from "react";
// import { useForm, useFieldArray } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { InternshipsValidationSchema } from "@/lib/validations/resume";
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
// import { z } from "zod";

// type InternshipsFormValues = z.infer<typeof InternshipsValidationSchema>;

// const InternshipsForm = ({ params }: { params: { id: string } }) => {
//   const listRef = useRef<HTMLDivElement | null>(null);
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();

//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);

//   const form = useForm<InternshipsFormValues>({
//     resolver: zodResolver(InternshipsValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       internships:
//         formData?.internships?.length > 0
//           ? formData.internships
//           : [
//               {
//                 role: "",
//                 companyName: "",
//                 city: "",
//                 startDate: "",
//                 endDate: "",
//                 description: "",
//               },
//             ],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({ control: form.control, name: "internships" });

//   const handleChange = (index: number, event: React.ChangeEvent<HTMLInputElement> | { target: { name: string; value: string } }) => {
//     const { name, value } = event.target;
//     const newEntries = form.getValues("internships").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "internships", value: newEntries } });
//   };

//   const addNew = () => {
//     const newEntry = { role: "", companyName: "", city: "", startDate: "", endDate: "", description: "" };
//     append(newEntry);
//     handleInputChange({ target: { name: "internships", value: form.getValues("internships").concat([newEntry]) } });
//   };

//   const removeOne = (index: number) => {
//     remove(index);
//     const newEntries = form.getValues("internships");
//     if (currentAiIndex !== null && currentAiIndex >= newEntries.length) setCurrentAiIndex(newEntries.length - 1 >= 0 ? newEntries.length - 1 : null);
//     handleInputChange({ target: { name: "internships", value: newEntries } });
//   };

//   const generateInternshipAI = async (index: number) => {
//     const intern = form.getValues("internships")[index];
//     if (!intern?.role || !intern?.companyName) {
//       toast({ title: "Missing info", description: "Enter role and company name before using AI.", variant: "destructive" });
//       return;
//     }

//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const text = await generateAISectionDescription(
//         `Internship: ${intern.role} at ${intern.companyName}. Describe responsibilities, what you learned, technologies (if any) and accomplishments in 3-4 lines suitable for a resume.`
//       );
//       form.setValue(`internships.${index}.description`, text, { shouldValidate: true });
//       handleInputChange({ target: { name: "internships", value: form.getValues("internships") } });
//       setTimeout(() => listRef?.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
//     } catch (err: any) {
//       console.error(err);
//       toast({ title: "AI error", description: "Could not generate internship description", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//     }
//   };

//   const onSave = async (data: InternshipsFormValues) => {
//     setIsLoading(true);
//     const result = await addInternshipsToResume(params.id, data.internships);

//     if (result.success) {
//       toast({ title: "Information saved.", description: "Internships updated successfully." });
//       handleInputChange({ target: { name: "internships", value: data.internships } });
//     } else {
//       toast({ title: "Uh Oh! Something went wrong.", description: result?.error, variant: "destructive" });
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div>
//       <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//         <h2 className="text-lg font-semibold">Internships</h2>
//         <p className="mt-1 text-sm text-slate-500">Add internship details</p>

//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//             {fields.map((item, index) => (
//               <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//                 <FormField control={form.control} name={`internships.${index}.role`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>Role:</FormLabel>
//                       <FormControl><Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} /></FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`internships.${index}.companyName`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>Company Name:</FormLabel>
//                       <FormControl><Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} /></FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`internships.${index}.city`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>City:</FormLabel>
//                       <FormControl><Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} /></FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`internships.${index}.startDate`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>Start Date:</FormLabel>
//                       <FormControl>
//                         <DatePickerWithIcon value={field.value as string} onChange={(v) => { field.onChange(v); handleChange(index, { target: { name: "startDate", value: v } }); }} />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`internships.${index}.endDate`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>End Date:</FormLabel>
//                       <FormControl>
//                         <DatePickerWithIcon value={field.value as string} onChange={(v) => { field.onChange(v); handleChange(index, { target: { name: "endDate", value: v } }); }} />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`internships.${index}.description`}>
//                   {({ field }) => (
//                     <FormItem className="col-span-2">
//                       <div className="flex justify-between items-end">
//                         <FormLabel>Description:</FormLabel>
//                         <Button variant="outline" size="sm" type="button" onClick={() => generateInternshipAI(index)} disabled={isAiLoading} className="flex gap-2">
//                           {isAiLoading && currentAiIndex === index ? <Loader2 className="animate-spin" size={16} /> : <Brain className="h-4 w-4" />}
//                           Generate from AI
//                         </Button>
//                       </div>
//                       <FormControl><Textarea {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} rows={5} /></FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>
//               </div>
//             ))}

//             <div className="mt-3 flex gap-2 justify-between">
//               <div className="flex gap-2">
//                 <Button variant="outline" onClick={addNew} type="button"><Plus className="size-4 mr-2" /> Add More</Button>
//                 <Button variant="outline" onClick={() => removeOne(fields.length - 1)} type="button"><Minus className="size-4 mr-2" /> Remove</Button>
//               </div>
//               <Button type="submit" disabled={isLoading || !form.formState.isValid} className="bg-primary-700 text-white">
//                 {isLoading ? <><Loader2 className="animate-spin" /> &nbsp; Saving</> : "Save"}
//               </Button>
//             </div>
//           </form>
//         </Form>
//       </div>

//       <div ref={listRef} />
//     </div>
//   );
// };

// export default InternshipsForm;




// "use client";

// import React, { useRef, useState } from "react";
// import { useForm, useFieldArray } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Loader2, Plus, Minus, Brain } from "lucide-react";

// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";

// import { useToast } from "@/components/ui/use-toast";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { addInternshipsToResume } from "@/lib/actions/resume.actions";
// import { generateAISectionDescription } from "@/lib/actions/gemini.actions";

// const InternshipsValidationSchema = z.object({
//   internships: z.array(
//     z.object({
//       role: z.string().min(1),
//       companyName: z.string().min(1),
//       city: z.string().optional(),
//       startDate: z.string().optional(),
//       endDate: z.string().optional(),
//       description: z.string().optional(),
//     })
//   ),
// });

// type InternshipsFormValues = z.infer<typeof InternshipsValidationSchema>;

// const InternshipsForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const listRef = useRef<HTMLDivElement | null>(null);

//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);
//   const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

//   const form = useForm<InternshipsFormValues>({
//     resolver: zodResolver(InternshipsValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       internships:
//         formData?.internships?.length > 0
//           ? formData.internships
//           : [
//               {
//                 role: "",
//                 companyName: "",
//                 city: "",
//                 startDate: "",
//                 endDate: "",
//                 description: "",
//               },
//             ],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({
//     control: form.control,
//     name: "internships",
//   });

//   const handleChange = (
//     index: number,
//     event:
//       | React.ChangeEvent<HTMLInputElement>
//       | React.ChangeEvent<HTMLTextAreaElement>
//       | { target: { name: string; value: string } }
//   ) => {
//     const { name, value } = event.target;
//     const newEntries = form.getValues("internships").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({
//       target: { name: "internships", value: newEntries },
//     });
//   };

//   const addNew = () => {
//     const newEntry = {
//       role: "",
//       companyName: "",
//       city: "",
//       startDate: "",
//       endDate: "",
//       description: "",
//     };
//     append(newEntry);
//     handleInputChange({
//       target: { name: "internships", value: form.getValues("internships").concat([newEntry]) },
//     });
//   };

//   const removeItem = (index: number) => {
//     remove(index);
//     const newEntries = form.getValues("internships");
//     handleInputChange({ target: { name: "internships", value: newEntries } });
//   };

//   async function handleGenerateAI(index: number) {
//     const entry = form.getValues("internships")[index];
//     if (!entry.role || !entry.companyName) {
//       toast({ title: "Missing info", description: "Enter role & company before using AI.", variant: "destructive" });
//       return;
//     }
//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const prompt = `Internship: ${entry.role} at ${entry.companyName}${entry.city ? `, ${entry.city}` : ""}. Write a 3-5 line resume-friendly description.`;
//       const text = await generateAISectionDescription(prompt);
//       setAiSuggestions((s) => [text, ...s]);
//       setTimeout(() => listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
//     } catch (err: any) {
//       toast({ title: "AI error", description: err?.message ?? "Could not generate", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//     }
//   }

//   const onSave = async (data: InternshipsFormValues) => {
//     setIsLoading(true);
//     try {
//       const result = await addInternshipsToResume(params.id, data.internships);
//       if (result.success) {
//         toast({ title: "Information saved.", description: "Internships updated successfully." });
//         handleInputChange({ target: { name: "internships", value: data.internships } });
//       } else {
//         toast({ title: "Uh Oh! Something went wrong.", description: result?.error, variant: "destructive" });
//       }
//     } catch (err: any) {
//       toast({ title: "Save error", description: err?.message ?? "Could not save", variant: "destructive" });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div>
//       <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//         <h2 className="text-lg font-semibold">Internships</h2>
//         <p className="mt-1 text-sm text-slate-500">Add internship experiences</p>

//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//             {fields.map((item, index) => (
//               <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//                 {/* Role */}
//                 <FormField
//                   control={form.control}
//                   name={`internships.${index}.role` as any}
//                   render={({ field }) => (
//                     <FormItem>
//                       <FormLabel>Role:</FormLabel>
//                       <FormControl>
//                         <Input {...field} value={field.value ?? ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />

//                 {/* Company */}
//                 <FormField
//                   control={form.control}
//                   name={`internships.${index}.companyName` as any}
//                   render={({ field }) => (
//                     <FormItem>
//                       <FormLabel>Company:</FormLabel>
//                       <FormControl>
//                         <Input {...field} value={field.value ?? ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />

//                 {/* City */}
//                 <FormField
//                   control={form.control}
//                   name={`internships.${index}.city` as any}
//                   render={({ field }) => (
//                     <FormItem>
//                       <FormLabel>City:</FormLabel>
//                       <FormControl>
//                         <Input {...field} value={field.value ?? ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />

//                 {/* Start date */}
//                 <FormField
//                   control={form.control}
//                   name={`internships.${index}.startDate` as any}
//                   render={({ field }) => (
//                     <FormItem>
//                       <FormLabel>Start Date:</FormLabel>
//                       <FormControl>
//                         <div className="relative">
//                           <Input {...field} type="date" value={field.value ?? ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                           <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">📅</div>
//                         </div>
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />

//                 {/* End date */}
//                 <FormField
//                   control={form.control}
//                   name={`internships.${index}.endDate` as any}
//                   render={({ field }) => (
//                     <FormItem>
//                       <FormLabel>End Date:</FormLabel>
//                       <FormControl>
//                         <div className="relative">
//                           <Input {...field} type="date" value={field.value ?? ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                           <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">📅</div>
//                         </div>
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />

//                 {/* Description with AI */}
//                 <FormField
//                   control={form.control}
//                   name={`internships.${index}.description` as any}
//                   render={({ field }) => (
//                     <FormItem className="col-span-2">
//                       <div className="flex justify-between items-end">
//                         <FormLabel>Description:</FormLabel>
//                         <Button
//                           variant="outline"
//                           onClick={() => handleGenerateAI(index)}
//                           type="button"
//                           size="sm"
//                           className="border-primary text-primary flex gap-2"
//                           disabled={isAiLoading}
//                         >
//                           {isAiLoading && currentAiIndex === index ? <Loader2 size={16} className="animate-spin" /> : <Brain className="h-4 w-4" />}
//                           Generate from AI
//                         </Button>
//                       </div>
//                       <FormControl>
//                         <Textarea {...field} value={field.value ?? ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} rows={5} />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />
//               </div>
//             ))}

//             <div className="mt-3 flex gap-2 justify-between">
//               <div className="flex gap-2">
//                 <Button variant="outline" onClick={addNew} type="button"><Plus className="size-4 mr-2" /> Add More</Button>
//                 <Button variant="outline" onClick={() => removeItem(fields.length - 1)} type="button"><Minus className="size-4 mr-2" /> Remove</Button>
//               </div>
//               <Button type="submit" disabled={isLoading || !form.formState.isValid} className="bg-primary-700 text-white">
//                 {isLoading ? (<><Loader2 size={20} className="animate-spin" /> &nbsp; Saving</>) : "Save"}
//               </Button>
//             </div>
//           </form>
//         </Form>
//       </div>

//       {aiSuggestions.length > 0 && (
//         <div className="my-5" ref={listRef}>
//           <h2 className="font-bold text-lg">AI Suggestions</h2>
//           {aiSuggestions.map((s, i) => (
//             <div key={i} onClick={() => {
//               if (currentAiIndex === null) return;
//               form.setValue(`internships.${currentAiIndex}.description`, s, { shouldValidate: true });
//               handleInputChange({ target: { name: "internships", value: form.getValues("internships") } });
//             }} className="p-4 my-3 bg-white rounded shadow cursor-pointer border-t-2">
//               <p className="text-sm">{s}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default InternshipsForm;

"use client";

import React, { useRef, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Plus, Minus, Brain } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { useToast } from "@/components/ui/use-toast";
import { useFormContext } from "@/lib/context/FormProvider";
import { addInternshipsToResume } from "@/lib/actions/resume.actions";
import { generateAISectionDescription } from "@/lib/actions/gemini.actions";

const InternshipsValidationSchema = z.object({
  internships: z.array(
    z.object({
      role: z.string().min(1),
      companyName: z.string().min(1),
      city: z.string().optional(),
      startDate: z.string().optional(),
      endDate: z.string().optional(),
      description: z.string().optional(),
    })
  ),
});

type InternshipsFormValues = z.infer<typeof InternshipsValidationSchema>;

const InternshipsForm = ({ params }: { params: { id: string } }) => {
  const { formData, handleInputChange } = useFormContext();
  const { toast } = useToast();
  const listRef = useRef<HTMLDivElement | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const form = useForm<InternshipsFormValues>({
    resolver: zodResolver(InternshipsValidationSchema),
    mode: "onChange",
    defaultValues: {
      internships:
        formData?.internships?.length > 0
          ? formData.internships
          : [
              {
                role: "",
                companyName: "",
                city: "",
                startDate: "",
                endDate: "",
                description: "",
              },
            ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "internships",
  });

  const handleChange = (
    index: number,
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
      | { target: { name: string; value: string } }
  ) => {
    const { name, value } = event.target;
    const newEntries = form.getValues("internships").slice();
    newEntries[index] = { ...newEntries[index], [name]: value };
    handleInputChange({
      target: { name: "internships", value: newEntries },
    });
  };

  const addNew = () => {
    const newEntry = {
      role: "",
      companyName: "",
      city: "",
      startDate: "",
      endDate: "",
      description: "",
    };
    append(newEntry);
    handleInputChange({
      target: { name: "internships", value: form.getValues("internships").concat([newEntry]) },
    });
  };

  const removeItem = (index: number) => {
    remove(index);
    const newEntries = form.getValues("internships");
    handleInputChange({ target: { name: "internships", value: newEntries } });
  };

  async function handleGenerateAI(index: number) {
    const entry = form.getValues("internships")[index];
    if (!entry.role || !entry.companyName) {
      toast({ title: "Missing info", description: "Enter role & company before using AI.", variant: "destructive" });
      return;
    }
    setCurrentAiIndex(index);
    setIsAiLoading(true);
    try {
      const prompt = `Internship: ${entry.role} at ${entry.companyName}${entry.city ? `, ${entry.city}` : ""}. Write a 3-5 line resume-friendly description.`;
      const text = await generateAISectionDescription(prompt);
      setAiSuggestions((s) => [text, ...s]);
      setTimeout(() => listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } catch (err: any) {
      toast({ title: "AI error", description: err?.message ?? "Could not generate", variant: "destructive" });
    } finally {
      setIsAiLoading(false);
    }
  }

  const onSave = async (data: InternshipsFormValues) => {
    setIsLoading(true);
    try {
      const result = await addInternshipsToResume(params.id, data.internships);
      if (result.success) {
        toast({ title: "Information saved.", description: "Internships updated successfully." });
        handleInputChange({ target: { name: "internships", value: data.internships } });
      } else {
        toast({ title: "Uh Oh! Something went wrong.", description: result?.error, variant: "destructive" });
      }
    } catch (err: any) {
      toast({ title: "Save error", description: err?.message ?? "Could not save", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
        <h2 className="text-lg font-semibold">Internships</h2>
        <p className="mt-1 text-sm text-slate-500">Add internship experiences</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
            {fields.map((item, index) => (
              <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
                {/* Role */}
                <FormField
                  control={form.control}
                  name={`internships.${index}.role` as any}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Role:</FormLabel>
                      <FormControl>
                        <Input {...field} value={field.value ?? ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Company */}
                <FormField
                  control={form.control}
                  name={`internships.${index}.companyName` as any}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company:</FormLabel>
                      <FormControl>
                        <Input {...field} value={field.value ?? ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* City */}
                <FormField
                  control={form.control}
                  name={`internships.${index}.city` as any}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>City:</FormLabel>
                      <FormControl>
                        <Input {...field} value={field.value ?? ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* START & END DATE — SAME ROW */}
                <div className="col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField
                    control={form.control}
                    name={`internships.${index}.startDate` as any}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Start Date:</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input {...field} type="date" value={field.value ?? ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400"></div>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`internships.${index}.endDate` as any}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>End Date:</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input {...field} type="date" value={field.value ?? ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400"></div>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Description with AI */}
                <FormField
                  control={form.control}
                  name={`internships.${index}.description` as any}
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <div className="flex justify-between items-end">
                        <FormLabel>Description:</FormLabel>
                        <Button
                          variant="outline"
                          onClick={() => { setCurrentAiIndex(index); handleGenerateAI(index); }}
                          type="button"
                          size="sm"
                          className="border-primary text-primary flex gap-2"
                          disabled={isAiLoading}
                        >
                          {isAiLoading && currentAiIndex === index ? <Loader2 size={16} className="animate-spin" /> : <Brain className="h-4 w-4" />}
                          Generate from AI
                        </Button>
                      </div>
                      <FormControl>
                        <Textarea {...field} value={field.value ?? ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} rows={5} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            ))}

            <div className="mt-3 flex gap-2 justify-between">
              <div className="flex gap-2">
                <Button variant="outline" onClick={addNew} type="button"><Plus className="size-4 mr-2" /> Add More</Button>
                <Button variant="outline" onClick={() => removeItem(fields.length - 1)} type="button"><Minus className="size-4 mr-2" /> Remove</Button>
              </div>
              <Button type="submit" disabled={isLoading || !form.formState.isValid} className="bg-primary-700 text-white">
                {isLoading ? (<><Loader2 size={20} className="animate-spin" /> &nbsp; Saving</>) : "Save"}
              </Button>
            </div>
          </form>
        </Form>
      </div>

      {aiSuggestions.length > 0 && (
        <div className="my-5" ref={listRef}>
          <h2 className="font-bold text-lg">AI Suggestions</h2>
          {aiSuggestions.map((s, i) => (
            <div key={i} onClick={() => {
              if (currentAiIndex === null) return;
              form.setValue(`internships.${currentAiIndex}.description`, s, { shouldValidate: true });
              handleInputChange({ target: { name: "internships", value: form.getValues("internships") } });
            }} className="p-4 my-3 bg-white rounded shadow cursor-pointer border-t-2">
              <p className="text-sm">{s}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InternshipsForm;
