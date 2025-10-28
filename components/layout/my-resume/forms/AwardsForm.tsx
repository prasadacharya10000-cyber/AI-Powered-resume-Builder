// "use client";

// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Input } from "@/components/ui/input";
// import { useToast } from "@/components/ui/use-toast";
// import { addAwardsToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Loader2, Minus, Plus } from "lucide-react";
// import React, { useState } from "react";
// import { useForm, useFieldArray } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { AwardsValidationSchema } from "@/lib/validations/resume";
// import { awardFields } from "@/lib/fields";
// import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
// import { z } from "zod";

// type T = z.infer<typeof AwardsValidationSchema>;

// const AwardsForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(false);

//   const form = useForm<T>({
//     resolver: zodResolver(AwardsValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       awards: formData?.awards?.length > 0 ? formData.awards : [{ title: "", issuer: "", year: "", description: "" }],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({ control: form.control, name: "awards" });

//   const handleChange = (index: number, e: any) => {
//     const { name, value } = e.target;
//     const newEntries = form.getValues("awards").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "awards", value: newEntries } });
//   };

//   const AddNew = () => {
//     append({ title: "", issuer: "", year: "", description: "" });
//     handleInputChange({ target: { name: "awards", value: form.getValues("awards") } });
//   };

//   const Remove = (index: number) => {
//     remove(index);
//     handleInputChange({ target: { name: "awards", value: form.getValues("awards") } });
//   };

//   const onSave = async (data: T) => {
//     setIsLoading(true);
//     const result = await addAwardsToResume(params.id, data.awards);
//     if (result.success) {
//       toast({ title: "Information saved.", description: "Achievements updated successfully." });
//       handleInputChange({ target: { name: "awards", value: data.awards } });
//     } else {
//       toast({ title: "Uh Oh!", description: result?.error, variant: "destructive" });
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//       <h2 className="text-lg font-semibold">Achievements / Awards</h2>
//       <p className="mt-1 text-sm text-slate-500">Add awards, recognitions, scholarships</p>

//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//           {fields.map((item, index) => (
//             <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//               {awardFields.map((config) => (
//                 <FormField key={String(config.name)} control={form.control} name={`awards.${index}.${String(config.name)}` as any}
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

// export default AwardsForm;




// "use client";

// import { Button } from "@/components/ui/button";
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { useToast } from "@/components/ui/use-toast";
// import DatePicker from "@/components/common/DatePicker";
// import { generateAISectionDescription } from "@/lib/actions/gemini.actions";
// import { addAwardsToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useState } from "react";
// import { useFieldArray, useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { AwardsValidationSchema } from "@/lib/validations/resume";

// type Values = z.infer<typeof AwardsValidationSchema>;

// const AwardsForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);

//   const form = useForm<Values>({
//     resolver: zodResolver(AwardsValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       awards: formData?.awards?.length > 0 ? formData.awards : [{ title: "", issuer: "", year: "", description: "" }],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({ control: form.control, name: "awards" });

//   const handleChange = (index: number, e: any) => {
//     const { name, value } = e.target;
//     const newEntries = form.getValues("awards").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "awards", value: newEntries } });
//   };

//   async function handleGenerateAI(index: number) {
//     const entry = form.getValues("awards")[index];
//     if (!entry?.title) {
//       toast({ title: "Missing info", description: "Enter award title to generate.", variant: "destructive" });
//       return;
//     }
//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const prompt = `Award: ${entry.title}${entry.issuer ? ` by ${entry.issuer}` : ""}. Summarize significance and result in 2 lines suitable for resume.`;
//       const text = await generateAISectionDescription(prompt);
//       form.setValue(`awards.${index}.description`, text, { shouldValidate: true });
//       handleInputChange({ target: { name: "awards", value: form.getValues("awards") } });
//       toast({ title: "AI generated" });
//     } catch (err: any) {
//       toast({ title: "AI error", description: err?.message ?? "Failed", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//       setCurrentAiIndex(null);
//     }
//   }

//   const Add = () => { append({ title: "", issuer: "", year: "", description: "" }); handleInputChange({ target: { name: "awards", value: form.getValues("awards") } }); };
//   const Remove = (index: number) => { remove(index); handleInputChange({ target: { name: "awards", value: form.getValues("awards") } }); };

//   const onSave = async (data: Values) => {
//     setIsLoading(true);
//     const result = await addAwardsToResume(params.id, data.awards);
//     if (result.success) {
//       toast({ title: "Saved", description: "Awards updated." });
//       handleInputChange({ target: { name: "awards", value: data.awards } });
//     } else {
//       toast({ title: "Error", description: result?.error, variant: "destructive" });
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//       <h2 className="text-lg font-semibold">Awards / Achievements</h2>
//       <p className="text-sm text-slate-500">Add awards and achievements</p>

//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//           {fields.map((item, index) => (
//             <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-4 rounded-lg">
//               <FormField name={`awards.${index}.title`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>Title:</FormLabel><FormControl><Input {...field} onChange={(e)=>{field.onChange(e); handleChange(index, e);}}/></FormControl></FormItem>
//               )} />
//               <FormField name={`awards.${index}.issuer`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>Issuer:</FormLabel><FormControl><Input {...field} onChange={(e)=>{field.onChange(e); handleChange(index, e);}}/></FormControl></FormItem>
//               )} />
//               <FormField name={`awards.${index}.year`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>Year:</FormLabel><FormControl><DatePicker value={field.value} onChange={(v)=>{field.onChange(v); handleChange(index, { target: { name: "year", value: v } });}} showMonthYearPicker={true} /></FormControl></FormItem>
//               )} />
//               <FormField name={`awards.${index}.description`} control={form.control} render={({ field }) => (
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

// export default AwardsForm;



// "use client";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import DatePickerWithIcon from "@/components/common/DatePickerWithIcon";
// import { useToast } from "@/components/ui/use-toast";
// import { generateAISectionDescription } from "@/lib/actions/gemini.actions";
// import { addAwardsToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useRef, useState } from "react";
// import { useForm, useFieldArray } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { AwardsValidationSchema } from "@/lib/validations/resume";
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
// import { z } from "zod";

// type AwardsFormValues = z.infer<typeof AwardsValidationSchema>;

// const AwardsForm = ({ params }: { params: { id: string } }) => {
//   const listRef = useRef<HTMLDivElement | null>(null);
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();

//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);

//   const form = useForm<AwardsFormValues>({
//     resolver: zodResolver(AwardsValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       awards:
//         formData?.awards?.length > 0
//           ? formData.awards
//           : [
//               { title: "", issuer: "", year: "", description: "" },
//             ],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({ control: form.control, name: "awards" });

//   const handleChange = (index: number, event: React.ChangeEvent<HTMLInputElement> | { target: { name: string; value: string } }) => {
//     const { name, value } = event.target;
//     const newEntries = form.getValues("awards").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "awards", value: newEntries } });
//   };

//   const addNew = () => {
//     const newEntry = { title: "", issuer: "", year: "", description: "" };
//     append(newEntry);
//     handleInputChange({ target: { name: "awards", value: form.getValues("awards").concat([newEntry]) } });
//   };

//   const removeOne = (index: number) => {
//     remove(index);
//     const newEntries = form.getValues("awards");
//     if (currentAiIndex !== null && currentAiIndex >= newEntries.length) setCurrentAiIndex(newEntries.length - 1 >= 0 ? newEntries.length - 1 : null);
//     handleInputChange({ target: { name: "awards", value: newEntries } });
//   };

//   const generateAwardAI = async (index: number) => {
//     const award = form.getValues("awards")[index];
//     if (!award?.title) {
//       toast({ title: "Missing info", description: "Enter award title before using AI.", variant: "destructive" });
//       return;
//     }

//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const text = await generateAISectionDescription(`Award: ${award.title} from ${award.issuer || "N/A"}. Provide a concise description (2-4 lines) emphasizing significance and impact.`);
//       form.setValue(`awards.${index}.description`, text, { shouldValidate: true });
//       handleInputChange({ target: { name: "awards", value: form.getValues("awards") } });
//       setTimeout(() => listRef?.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
//     } catch (err: any) {
//       console.error(err);
//       toast({ title: "AI error", description: "Could not generate award description", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//     }
//   };

//   const onSave = async (data: AwardsFormValues) => {
//     setIsLoading(true);
//     const result = await addAwardsToResume(params.id, data.awards);

//     if (result.success) {
//       toast({ title: "Information saved.", description: "Awards updated successfully." });
//       handleInputChange({ target: { name: "awards", value: data.awards } });
//     } else {
//       toast({ title: "Uh Oh! Something went wrong.", description: result?.error, variant: "destructive" });
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div>
//       <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//         <h2 className="text-lg font-semibold">Awards & Achievements</h2>
//         <p className="mt-1 text-sm text-slate-500">Add awards or notable achievements</p>

//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//             {fields.map((item, index) => (
//               <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//                 <FormField control={form.control} name={`awards.${index}.title`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>Title:</FormLabel>
//                       <FormControl><Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} /></FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`awards.${index}.issuer`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>Issuer:</FormLabel>
//                       <FormControl><Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} /></FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`awards.${index}.year`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>Year:</FormLabel>
//                       <FormControl>
//                         <DatePickerWithIcon value={field.value as string} onChange={(v) => { field.onChange(v); handleChange(index, { target: { name: "year", value: v } }); }} dateFormat="yyyy" />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`awards.${index}.description`}>
//                   {({ field }) => (
//                     <FormItem className="col-span-2">
//                       <div className="flex justify-between items-end">
//                         <FormLabel>Description:</FormLabel>
//                         <Button variant="outline" size="sm" type="button" onClick={() => generateAwardAI(index)} disabled={isAiLoading} className="flex gap-2">
//                           {isAiLoading && currentAiIndex === index ? <Loader2 className="animate-spin" size={16} /> : <Brain className="h-4 w-4" />}
//                           Generate from AI
//                         </Button>
//                       </div>
//                       <FormControl><Textarea {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} rows={4} /></FormControl>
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

// export default AwardsForm;



// AwardsForm.tsx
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
import { addAwardsToResume } from "@/lib/actions/resume.actions";
import { generateAISectionDescription } from "@/lib/actions/gemini.actions"; // server action wrapper you added

// Validation (simple zod for this form, you already have AwardsValidationSchema in validations; reuse if you prefer)
const AwardsValidationSchema = z.object({
  awards: z.array(
    z.object({
      title: z.string().min(1, "Award title required"),
      issuer: z.string().optional(),
      year: z.string().optional(),
      description: z.string().optional(),
    })
  ),
});

type AwardsFormValues = z.infer<typeof AwardsValidationSchema>;

const AwardsForm = ({ params }: { params: { id: string } }) => {
  const { formData, handleInputChange } = useFormContext();
  const { toast } = useToast();
  const listRef = useRef<HTMLDivElement | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const form = useForm<AwardsFormValues>({
    resolver: zodResolver(AwardsValidationSchema),
    mode: "onChange",
    defaultValues: {
      awards:
        formData?.awards?.length > 0
          ? formData.awards
          : [
              {
                title: "",
                issuer: "",
                year: "",
                description: "",
              },
            ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "awards",
  });

  const handleChange = (
    index: number,
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
      | { target: { name: string; value: string } }
  ) => {
    const { name, value } = event.target;
    const newEntries = form.getValues("awards").slice();
    newEntries[index] = { ...newEntries[index], [name]: value };
    handleInputChange({
      target: { name: "awards", value: newEntries },
    });
  };

  const addNew = () => {
    const newEntry = { title: "", issuer: "", year: "", description: "" };
    append(newEntry);
    handleInputChange({
      target: { name: "awards", value: form.getValues("awards").concat([newEntry]) },
    });
  };

  const removeItem = (index: number) => {
    remove(index);
    const newEntries = form.getValues("awards");
    handleInputChange({ target: { name: "awards", value: newEntries } });
  };

  async function handleGenerateAI(index: number) {
    const entry = form.getValues("awards")[index];
    if (!entry.title) {
      toast({ title: "Missing info", description: "Enter award title before using AI.", variant: "destructive" });
      return;
    }

    setCurrentAiIndex(index);
    setIsAiLoading(true);
    try {
      const prompt = `Award: "${entry.title}"${entry.issuer ? ` from ${entry.issuer}` : ""}${entry.year ? ` (${entry.year})` : ""}. Write a concise 2-4 line resume-friendly description highlighting significance and accomplishment.`;
      const text = await generateAISectionDescription(prompt);
      // accumulate suggestions
      setAiSuggestions((s) => [text, ...s]);
      setTimeout(() => listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } catch (err: any) {
      toast({ title: "AI error", description: err?.message ?? "Could not generate", variant: "destructive" });
    } finally {
      setIsAiLoading(false);
    }
  }

  const onSave = async (data: AwardsFormValues) => {
    setIsLoading(true);
    try {
      const result = await addAwardsToResume(params.id, data.awards);
      if (result.success) {
        toast({ title: "Information saved.", description: "Awards updated successfully." });
        handleInputChange({ target: { name: "awards", value: data.awards } });
      } else {
        toast({ title: "Uh Oh! Something went wrong.", description: result?.error || "Save failed", variant: "destructive" });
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
        <h2 className="text-lg font-semibold leading-none tracking-tight">Awards & Achievements</h2>
        <p className="mt-1 text-sm text-slate-500">Add your awards, honors, and achievements</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
            {fields.map((item, index) => (
              <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
                {/* Title */}
                <FormField
                  control={form.control}
                  name={`awards.${index}.title` as any}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title:</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value ?? ""}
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

                {/* Issuer */}
                <FormField
                  control={form.control}
                  name={`awards.${index}.issuer` as any}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Issuer:</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value ?? ""}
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

                {/* Year */}
                <FormField
                  control={form.control}
                  name={`awards.${index}.year` as any}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Year:</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="text"
                          placeholder="YYYY"
                          value={field.value ?? ""}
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

                {/* Description + AI */}
                <FormField
                  control={form.control}
                  name={`awards.${index}.description` as any}
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <div className="flex justify-between items-end">
                        <FormLabel>Description:</FormLabel>
                        <Button
                          variant="outline"
                          onClick={() => handleGenerateAI(index)}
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
                        <Textarea
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => {
                            field.onChange(e);
                            handleChange(index, e);
                          }}
                          rows={4}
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
                <Button variant="outline" onClick={addNew} type="button"><Plus className="size-4 mr-2" /> Add More</Button>
                <Button variant="outline" onClick={() => removeItem(fields.length - 1)} type="button"><Minus className="size-4 mr-2" /> Remove</Button>
              </div>

              <Button type="submit" disabled={isLoading || !form.formState.isValid} className="bg-primary-700 hover:bg-primary-800 text-white">
                {isLoading ? (<><Loader2 size={20} className="animate-spin" /> &nbsp; Saving</>) : ("Save")}
              </Button>
            </div>
          </form>
        </Form>
      </div>

      {aiSuggestions.length > 0 && (
        <div className="my-5" ref={listRef}>
          <h2 className="font-bold text-lg">AI Suggestions</h2>
          {aiSuggestions.map((s, i) => (
            <div
              key={i}
              onClick={() => {
                if (currentAiIndex === null) return;
                form.setValue(`awards.${currentAiIndex}.description`, s, { shouldValidate: true });
                handleInputChange({ target: { name: "awards", value: form.getValues("awards") } });
              }}
              className="p-4 my-3 bg-white rounded shadow cursor-pointer border-t-2"
            >
              <p className="text-sm">{s}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AwardsForm;
