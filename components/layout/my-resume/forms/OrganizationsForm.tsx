// "use client";

// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Input } from "@/components/ui/input";
// import { useToast } from "@/components/ui/use-toast";
// import { addOrganizationsToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Loader2, Minus, Plus } from "lucide-react";
// import React, { useState } from "react";
// import { useForm, useFieldArray } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { OrganizationsValidationSchema } from "@/lib/validations/resume";
// import { organizationFields } from "@/lib/fields";
// import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
// import { z } from "zod";

// type T = z.infer<typeof OrganizationsValidationSchema>;

// const OrganizationsForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(false);

//   const form = useForm<T>({
//     resolver: zodResolver(OrganizationsValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       organizations: formData?.organizations?.length > 0 ? formData.organizations : [{ organizationName: "", role: "", startDate: "", endDate: "", description: "" }],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({ control: form.control, name: "organizations" });

//   const handleChange = (index: number, e: any) => {
//     const { name, value } = e.target;
//     const newEntries = form.getValues("organizations").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "organizations", value: newEntries } });
//   };

//   const AddNew = () => {
//     append({ organizationName: "", role: "", startDate: "", endDate: "", description: "" });
//     handleInputChange({ target: { name: "organizations", value: form.getValues("organizations") } });
//   };

//   const Remove = (index: number) => {
//     remove(index);
//     handleInputChange({ target: { name: "organizations", value: form.getValues("organizations") } });
//   };

//   const onSave = async (data: T) => {
//     setIsLoading(true);
//     const result = await addOrganizationsToResume(params.id, data.organizations);
//     if (result.success) {
//       toast({ title: "Information saved.", description: "Organizations updated successfully." });
//       handleInputChange({ target: { name: "organizations", value: data.organizations } });
//     } else {
//       toast({ title: "Uh Oh!", description: result?.error, variant: "destructive" });
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//       <h2 className="text-lg font-semibold">Organizations</h2>
//       <p className="mt-1 text-sm text-slate-500">Add college clubs, volunteering, or org roles</p>

//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//           {fields.map((item, index) => (
//             <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//               {organizationFields.map((config) => (
//                 <FormField key={String(config.name)} control={form.control} name={`organizations.${index}.${String(config.name)}` as any}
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

// export default OrganizationsForm;




// "use client";

// import { Button } from "@/components/ui/button";
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { useToast } from "@/components/ui/use-toast";
// import DatePicker from "@/components/common/DatePicker";
// import { generateAISectionDescription } from "@/lib/actions/gemini.actions";
// import { addOrganizationsToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useState } from "react";
// import { useFieldArray, useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { OrganizationsValidationSchema } from "@/lib/validations/resume";

// type Values = z.infer<typeof OrganizationsValidationSchema>;

// const OrganizationsForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);

//   const form = useForm<Values>({
//     resolver: zodResolver(OrganizationsValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       organizations: formData?.organizations?.length > 0 ? formData.organizations : [{ organizationName: "", role: "", startDate: "", endDate: "", description: "" }],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({ control: form.control, name: "organizations" });

//   const handleChange = (index: number, e: any) => {
//     const { name, value } = e.target;
//     const newEntries = form.getValues("organizations").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "organizations", value: newEntries } });
//   };

//   async function handleGenerateAI(index: number) {
//     const entry = form.getValues("organizations")[index];
//     if (!entry?.organizationName) {
//       toast({ title: "Missing info", description: "Enter organization name to generate.", variant: "destructive" });
//       return;
//     }
//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const prompt = `Organization involvement: ${entry.organizationName} ${entry.role ? `- Role: ${entry.role}` : ""}. Describe responsibilities and achievements in 3 short lines.`;
//       const text = await generateAISectionDescription(prompt);
//       form.setValue(`organizations.${index}.description`, text, { shouldValidate: true });
//       handleInputChange({ target: { name: "organizations", value: form.getValues("organizations") } });
//       toast({ title: "AI generated" });
//     } catch (err: any) {
//       toast({ title: "AI error", description: err?.message ?? "Failed", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//       setCurrentAiIndex(null);
//     }
//   }

//   const Add = () => { append({ organizationName: "", role: "", startDate: "", endDate: "", description: "" }); handleInputChange({ target: { name: "organizations", value: form.getValues("organizations") } }); };
//   const Remove = (index: number) => { remove(index); handleInputChange({ target: { name: "organizations", value: form.getValues("organizations") } }); };

//   const onSave = async (data: Values) => {
//     setIsLoading(true);
//     const result = await addOrganizationsToResume(params.id, data.organizations);
//     if (result.success) {
//       toast({ title: "Saved", description: "Organizations updated." });
//       handleInputChange({ target: { name: "organizations", value: data.organizations } });
//     } else {
//       toast({ title: "Error", description: result?.error, variant: "destructive" });
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//       <h2 className="text-lg font-semibold">Organizations & Roles</h2>
//       <p className="text-sm text-slate-500">Add organizations, clubs, or volunteer positions</p>

//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//           {fields.map((item, index) => (
//             <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-4 rounded-lg">
//               <FormField name={`organizations.${index}.organizationName`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>Organization:</FormLabel><FormControl><Input {...field} onChange={(e)=>{field.onChange(e); handleChange(index, e);}}/></FormControl></FormItem>
//               )} />
//               <FormField name={`organizations.${index}.role`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>Role:</FormLabel><FormControl><Input {...field} onChange={(e)=>{field.onChange(e); handleChange(index, e);}}/></FormControl></FormItem>
//               )} />

//               <FormField name={`organizations.${index}.startDate`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>Start Date:</FormLabel><FormControl><DatePicker value={field.value} onChange={(v)=>{field.onChange(v); handleChange(index, { target: { name: "startDate", value: v } });}} /></FormControl></FormItem>
//               )} />
//               <FormField name={`organizations.${index}.endDate`} control={form.control} render={({ field }) => (
//                 <FormItem><FormLabel>End Date:</FormLabel><FormControl><DatePicker value={field.value} onChange={(v)=>{field.onChange(v); handleChange(index, { target: { name: "endDate", value: v } });}} /></FormControl></FormItem>
//               )} />

//               <FormField name={`organizations.${index}.description`} control={form.control} render={({ field }) => (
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

// export default OrganizationsForm;



// "use client";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import DatePickerWithIcon from "@/components/common/DatePickerWithIcon";
// import { useToast } from "@/components/ui/use-toast";
// import { generateAISectionDescription } from "@/lib/actions/gemini.actions";
// import { addOrganizationsToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useRef, useState } from "react";
// import { useForm, useFieldArray } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { OrganizationsValidationSchema } from "@/lib/validations/resume";
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
// import { z } from "zod";

// type OrganizationsFormValues = z.infer<typeof OrganizationsValidationSchema>;

// const OrganizationsForm = ({ params }: { params: { id: string } }) => {
//   const listRef = useRef<HTMLDivElement | null>(null);
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();

//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);

//   const form = useForm<OrganizationsFormValues>({
//     resolver: zodResolver(OrganizationsValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       organizations:
//         formData?.organizations?.length > 0
//           ? formData.organizations
//           : [
//               {
//                 organizationName: "",
//                 role: "",
//                 startDate: "",
//                 endDate: "",
//                 description: "",
//               },
//             ],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({ control: form.control, name: "organizations" });

//   const handleChange = (index: number, event: React.ChangeEvent<HTMLInputElement> | { target: { name: string; value: string } }) => {
//     const { name, value } = event.target;
//     const newEntries = form.getValues("organizations").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "organizations", value: newEntries } });
//   };

//   const addNew = () => {
//     const newEntry = { organizationName: "", role: "", startDate: "", endDate: "", description: "" };
//     append(newEntry);
//     handleInputChange({ target: { name: "organizations", value: form.getValues("organizations").concat([newEntry]) } });
//   };

//   const removeOne = (index: number) => {
//     remove(index);
//     const newEntries = form.getValues("organizations");
//     if (currentAiIndex !== null && currentAiIndex >= newEntries.length) setCurrentAiIndex(newEntries.length - 1 >= 0 ? newEntries.length - 1 : null);
//     handleInputChange({ target: { name: "organizations", value: newEntries } });
//   };

//   const generateOrgAI = async (index: number) => {
//     const org = form.getValues("organizations")[index];
//     if (!org?.organizationName) {
//       toast({ title: "Missing info", description: "Enter organization name before using AI.", variant: "destructive" });
//       return;
//     }

//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const text = await generateAISectionDescription(`Organization: ${org.organizationName}. Role: ${org.role || "N/A"}. Provide a brief description of the organization/role and your contribution or activities in 2-4 lines.`);
//       form.setValue(`organizations.${index}.description`, text, { shouldValidate: true });
//       handleInputChange({ target: { name: "organizations", value: form.getValues("organizations") } });
//       setTimeout(() => listRef?.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
//     } catch (err: any) {
//       console.error(err);
//       toast({ title: "AI error", description: "Could not generate organization description", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//     }
//   };

//   const onSave = async (data: OrganizationsFormValues) => {
//     setIsLoading(true);
//     const result = await addOrganizationsToResume(params.id, data.organizations);

//     if (result.success) {
//       toast({ title: "Information saved.", description: "Organizations updated successfully." });
//       handleInputChange({ target: { name: "organizations", value: data.organizations } });
//     } else {
//       toast({ title: "Uh Oh! Something went wrong.", description: result?.error, variant: "destructive" });
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div>
//       <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//         <h2 className="text-lg font-semibold">Organizations</h2>
//         <p className="mt-1 text-sm text-slate-500">Add organizations and roles</p>

//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//             {fields.map((item, index) => (
//               <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//                 <FormField control={form.control} name={`organizations.${index}.organizationName`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>Organization Name:</FormLabel>
//                       <FormControl><Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} /></FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`organizations.${index}.role`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>Role (optional):</FormLabel>
//                       <FormControl><Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} /></FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`organizations.${index}.startDate`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>Start Date:</FormLabel>
//                       <FormControl><DatePickerWithIcon value={field.value as string} onChange={(v) => { field.onChange(v); handleChange(index, { target: { name: "startDate", value: v } }); }} /></FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`organizations.${index}.endDate`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>End Date:</FormLabel>
//                       <FormControl><DatePickerWithIcon value={field.value as string} onChange={(v) => { field.onChange(v); handleChange(index, { target: { name: "endDate", value: v } }); }} /></FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`organizations.${index}.description`}>
//                   {({ field }) => (
//                     <FormItem className="col-span-2">
//                       <div className="flex justify-between items-end">
//                         <FormLabel>Description:</FormLabel>
//                         <Button variant="outline" size="sm" type="button" onClick={() => generateOrgAI(index)} disabled={isAiLoading} className="flex gap-2">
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

// export default OrganizationsForm;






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
import { addOrganizationsToResume } from "@/lib/actions/resume.actions";
import { generateAISectionDescription } from "@/lib/actions/gemini.actions"; // server action

// simple zod schema (or use your shared one)
const OrganizationsValidationSchema = z.object({
  organizations: z.array(
    z.object({
      organizationName: z.string().min(1),
      role: z.string().optional(),
      startDate: z.string().optional(),
      endDate: z.string().optional(),
      description: z.string().optional(),
    })
  ),
});

type OrganizationsFormValues = z.infer<typeof OrganizationsValidationSchema>;

const OrganizationsForm = ({ params }: { params: { id: string } }) => {
  const { formData, handleInputChange } = useFormContext();
  const { toast } = useToast();
  const listRef = useRef<HTMLDivElement | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const form = useForm<OrganizationsFormValues>({
    resolver: zodResolver(OrganizationsValidationSchema),
    mode: "onChange",
    defaultValues: {
      organizations:
        formData?.organizations?.length > 0
          ? formData.organizations
          : [
              {
                organizationName: "",
                role: "",
                startDate: "",
                endDate: "",
                description: "",
              },
            ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "organizations",
  });

  const handleChange = (
    index: number,
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
      | { target: { name: string; value: string } }
  ) => {
    const { name, value } = event.target;
    const newEntries = form.getValues("organizations").slice();
    newEntries[index] = { ...newEntries[index], [name]: value };
    handleInputChange({
      target: { name: "organizations", value: newEntries },
    });
  };

  const addNewOrg = () => {
    const newEntry = {
      organizationName: "",
      role: "",
      startDate: "",
      endDate: "",
      description: "",
    };
    append(newEntry);
    handleInputChange({
      target: { name: "organizations", value: form.getValues("organizations").concat([newEntry]) },
    });
  };

  const removeOrg = (index: number) => {
    remove(index);
    const newEntries = form.getValues("organizations");
    handleInputChange({ target: { name: "organizations", value: newEntries } });
  };

  async function handleGenerateAI(index: number) {
    const org = form.getValues("organizations")[index];
    if (!org.organizationName) {
      toast({
        title: "Missing info",
        description: "Enter organization name before using AI.",
        variant: "destructive",
      });
      return;
    }

    setCurrentAiIndex(index);
    setIsAiLoading(true);
    try {
      const prompt = `Organization involvement: ${org.organizationName}${org.role ? `; Role: ${org.role}` : ""} — Write a concise 3-5 line description suitable for a resume.`;
      const text = await generateAISectionDescription(prompt);
      setAiSuggestions((prev) => [text, ...prev]);
      setTimeout(() => listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } catch (err: any) {
      toast({ title: "AI error", description: err?.message ?? "Could not generate text", variant: "destructive" });
    } finally {
      setIsAiLoading(false);
    }
  }

  const onSave = async (data: OrganizationsFormValues) => {
    setIsLoading(true);
    try {
      const result = await addOrganizationsToResume(params.id, data.organizations);
      if (result.success) {
        toast({ title: "Information saved.", description: "Organizations updated successfully." });
        handleInputChange({ target: { name: "organizations", value: data.organizations } });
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
        <h2 className="text-lg font-semibold">Organizations</h2>
        <p className="mt-1 text-sm text-slate-500">Add organizations / volunteering / leadership</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
            {fields.map((item, index) => (
              <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
                <FormField
                  control={form.control}
                  name={`organizations.${index}.organizationName` as any}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Organization Name:</FormLabel>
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

                <FormField
                  control={form.control}
                  name={`organizations.${index}.role` as any}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Role:</FormLabel>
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

                <FormField
                  control={form.control}
                  name={`organizations.${index}.startDate` as any}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Start Date:</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            {...field}
                            type="date"
                            value={field.value ?? ""}
                            onChange={(e) => {
                              field.onChange(e);
                              handleChange(index, e);
                            }}
                          />
                          <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">📅</div>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`organizations.${index}.endDate` as any}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>End Date:</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            {...field}
                            type="date"
                            value={field.value ?? ""}
                            onChange={(e) => {
                              field.onChange(e);
                              handleChange(index, e);
                            }}
                          />
                          <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">📅</div>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`organizations.${index}.description` as any}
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
                          rows={5}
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
                <Button variant="outline" onClick={addNewOrg} type="button">
                  <Plus className="size-4 mr-2" /> Add More
                </Button>
                <Button variant="outline" onClick={() => removeOrg(fields.length - 1)} type="button">
                  <Minus className="size-4 mr-2" /> Remove
                </Button>
              </div>

              <Button type="submit" disabled={isLoading || !form.formState.isValid} className="bg-primary-700 text-white">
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

      {/* AI suggestions list */}
      {aiSuggestions.length > 0 && (
        <div className="my-5" ref={listRef}>
          <h2 className="font-bold text-lg">AI Suggestions</h2>
          {aiSuggestions.map((sugg, i) => (
            <div
              key={i}
              onClick={() => {
                if (currentAiIndex === null) return;
                form.setValue(`organizations.${currentAiIndex}.description`, sugg, { shouldValidate: true });
                handleInputChange({ target: { name: "organizations", value: form.getValues("organizations") } });
              }}
              className="p-4 my-3 bg-white rounded shadow cursor-pointer border-t-2"
            >
              <p className="text-sm">{sugg}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrganizationsForm;
