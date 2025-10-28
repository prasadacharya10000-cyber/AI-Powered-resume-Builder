// "use client";

// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Input } from "@/components/ui/input";
// import { useToast } from "@/components/ui/use-toast";
// import { addProjectsToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useRef, useState } from "react";
// import { useForm, useFieldArray } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { ProjectsValidationSchema } from "@/lib/validations/resume";
// import { projectFields } from "@/lib/fields";
// import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
// import { z } from "zod";

// type ProjectsFormValues = z.infer<typeof ProjectsValidationSchema>;

// const ProjectsForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(false);

//   const form = useForm<ProjectsFormValues>({
//     resolver: zodResolver(ProjectsValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       projects:
//         formData?.projects?.length > 0
//           ? formData.projects
//           : [
//               {
//                 title: "",
//                 link: "",
//                 startDate: "",
//                 endDate: "",
//                 description: "",
//                 techStack: "",
//               },
//             ],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({
//     control: form.control,
//     name: "projects",
//   });

//   const handleChange = (index: number, event: any) => {
//     const { name, value } = event.target;
//     const newEntries = form.getValues("projects").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "projects", value: newEntries } });
//   };

//   const AddNew = () => {
//     const newEntry = { title: "", link: "", startDate: "", endDate: "", description: "", techStack: "" };
//     append(newEntry);
//     handleInputChange({ target: { name: "projects", value: form.getValues("projects").concat([newEntry]) } });
//   };

//   const Remove = (index: number) => {
//     remove(index);
//     handleInputChange({ target: { name: "projects", value: form.getValues("projects") } });
//   };

//   const onSave = async (data: ProjectsFormValues) => {
//     setIsLoading(true);
//     const result = await addProjectsToResume(params.id, data.projects);
//     if (result.success) {
//       toast({ title: "Information saved.", description: "Projects updated successfully." });
//       handleInputChange({ target: { name: "projects", value: data.projects } });
//     } else {
//       toast({ title: "Uh Oh! Something went wrong.", description: result?.error, variant: "destructive" });
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div>
//       <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//         <h2 className="text-lg font-semibold">Projects</h2>
//         <p className="mt-1 text-sm text-slate-500">Add your notable projects</p>

//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//             {fields.map((item, index) => (
//               <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//                 {projectFields.map((config) => (
//                   <FormField key={String(config.name)} control={form.control} name={`projects.${index}.${String(config.name)}` as any}
//                     render={({ field }) => (
//                       <FormItem className={config.colSpan || ""}>
//                         <FormLabel className="text-slate-700 font-semibold">{config.label}:</FormLabel>
//                         <FormControl>
//                           {config.type === "textarea" ? (
//                             <Textarea {...field} rows={6} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                           ) : (
//                             <Input type={config.type} {...field} value={field.value as any || ""} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                           )}
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />
//                 ))}
//               </div>
//             ))}

//             <div className="mt-3 flex gap-2 justify-between">
//               <div className="flex gap-2">
//                 <Button variant="outline" onClick={AddNew} type="button"><Plus className="mr-2" /> Add More</Button>
//                 <Button variant="outline" onClick={() => Remove(fields.length - 1)} type="button"><Minus className="mr-2" /> Remove</Button>
//               </div>
//               <Button type="submit" disabled={!form.formState.isValid || isLoading} className="bg-primary-700 text-white">
//                 {isLoading ? <><Loader2 className="animate-spin" /> Saving</> : "Save"}
//               </Button>
//             </div>
//           </form>
//         </Form>
//       </div>
//     </div>
//   );
// };

// export default ProjectsForm;





// "use client";

// import { Button } from "@/components/ui/button";
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { useToast } from "@/components/ui/use-toast";
// import DatePicker from "@/components/common/DatePicker";
// import { generateAISectionDescription } from "@/lib/actions/gemini.actions";
// import { addProjectsToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useState } from "react";
// import { useFieldArray, useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { ProjectsValidationSchema } from "@/lib/validations/resume";

// type Values = z.infer<typeof ProjectsValidationSchema>;

// const ProjectsForm = ({ params }: { params: { id: string } }) => {
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);

//   const form = useForm<Values>({
//     resolver: zodResolver(ProjectsValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       projects: formData?.projects?.length > 0 ? formData.projects : [{ title: "", link: "", startDate: "", endDate: "", description: "", techStack: "" }],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({ control: form.control, name: "projects" });

//   const handleChange = (index: number, e: any) => {
//     const { name, value } = e.target;
//     const newEntries = form.getValues("projects").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({ target: { name: "projects", value: newEntries } });
//   };

//   async function handleGenerateAI(index: number) {
//     const p = form.getValues("projects")[index];
//     if (!p?.title) {
//       toast({ title: "Missing info", description: "Enter project title to generate.", variant: "destructive" });
//       return;
//     }
//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const prompt = `Project: ${p.title}${p.link ? ` (link: ${p.link})` : ""}. Describe the project summary, main achievement and tech used in 3 short lines for a resume.`;
//       const text = await generateAISectionDescription(prompt);
//       form.setValue(`projects.${index}.description`, text, { shouldValidate: true });
//       handleInputChange({ target: { name: "projects", value: form.getValues("projects") } });
//       toast({ title: "AI generated", description: "Project description added." });
//     } catch (err: any) {
//       toast({ title: "AI error", description: err?.message ?? "Failed to generate" , variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//       setCurrentAiIndex(null);
//     }
//   }

//   const Add = () => {
//     append({ title: "", link: "", startDate: "", endDate: "", description: "", techStack: "" });
//     handleInputChange({ target: { name: "projects", value: form.getValues("projects").concat([{ title: "", link: "", startDate: "", endDate: "", description: "", techStack: "" }]) } });
//   };

//   const Remove = (index: number) => {
//     remove(index);
//     handleInputChange({ target: { name: "projects", value: form.getValues("projects") } });
//   };

//   const onSave = async (data: Values) => {
//     setIsLoading(true);
//     const result = await addProjectsToResume(params.id, data.projects);
//     if (result.success) {
//       toast({ title: "Saved", description: "Projects updated." });
//       handleInputChange({ target: { name: "projects", value: data.projects } });
//     } else {
//       toast({ title: "Error", description: result?.error, variant: "destructive" });
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//       <h2 className="text-lg font-semibold">Projects</h2>
//       <p className="text-sm text-slate-500">Add significant projects</p>

//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//           {fields.map((item, index) => (
//             <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-4 rounded-lg">
//               <FormField name={`projects.${index}.title`} control={form.control} render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Title:</FormLabel>
//                   <FormControl>
//                     <Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )} />
//               <FormField name={`projects.${index}.link`} control={form.control} render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Link:</FormLabel>
//                   <FormControl>
//                     <Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )} />

//               <FormField name={`projects.${index}.startDate`} control={form.control} render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Start Date:</FormLabel>
//                   <FormControl>
//                     <DatePicker value={field.value} onChange={(v) => { field.onChange(v); handleChange(index, { target: { name: "startDate", value: v } }); }} placeholder="Start date" />
//                   </FormControl>
//                 </FormItem>
//               )} />
//               <FormField name={`projects.${index}.endDate`} control={form.control} render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>End Date:</FormLabel>
//                   <FormControl>
//                     <DatePicker value={field.value} onChange={(v) => { field.onChange(v); handleChange(index, { target: { name: "endDate", value: v } }); }} placeholder="End date (leave blank if present)" />
//                   </FormControl>
//                 </FormItem>
//               )} />

//               <FormField name={`projects.${index}.description`} control={form.control} render={({ field }) => (
//                 <FormItem className="col-span-2">
//                   <div className="flex justify-between items-end">
//                     <FormLabel>Description:</FormLabel>
//                     <Button variant="outline" size="sm" onClick={() => handleGenerateAI(index)} disabled={isAiLoading}>
//                       {isAiLoading && currentAiIndex === index ? <Loader2 className="animate-spin" /> : <Brain />} Generate from AI
//                     </Button>
//                   </div>
//                   <FormControl>
//                     <Textarea {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} rows={5} />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )} />

//               <FormField name={`projects.${index}.techStack`} control={form.control} render={({ field }) => (
//                 <FormItem className="col-span-2">
//                   <FormLabel>Tech Stack:</FormLabel>
//                   <FormControl>
//                     <Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                   </FormControl>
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

// export default ProjectsForm;

// "use client";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import DatePickerWithIcon from "@/components/common/DatePickerWithIcon";
// import { useToast } from "@/components/ui/use-toast";
// import { generateAISectionDescription } from "@/lib/actions/gemini.actions";
// import { addProjectsToResume } from "@/lib/actions/resume.actions";
// import { useFormContext } from "@/lib/context/FormProvider";
// import { Brain, Loader2, Minus, Plus } from "lucide-react";
// import React, { useRef, useState } from "react";
// import { useForm, useFieldArray } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { ProjectsValidationSchema } from "@/lib/validations/resume";
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
// import { z } from "zod";

// type ProjectsFormValues = z.infer<typeof ProjectsValidationSchema>;

// const ProjectsForm = ({ params }: { params: { id: string } }) => {
//   const listRef = useRef<HTMLDivElement | null>(null);
//   const { formData, handleInputChange } = useFormContext();
//   const { toast } = useToast();

//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiLoading, setIsAiLoading] = useState(false);
//   const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);

//   const form = useForm<ProjectsFormValues>({
//     resolver: zodResolver(ProjectsValidationSchema),
//     mode: "onChange",
//     defaultValues: {
//       projects:
//         formData?.projects?.length > 0
//           ? formData.projects
//           : [
//               {
//                 title: "",
//                 link: "",
//                 startDate: "",
//                 endDate: "",
//                 description: "",
//                 techStack: "",
//               },
//             ],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({
//     control: form.control,
//     name: "projects",
//   });

//   const handleChange = (
//     index: number,
//     event: React.ChangeEvent<HTMLInputElement> | { target: { name: string; value: string } }
//   ) => {
//     const { name, value } = event.target;
//     const newEntries = form.getValues("projects").slice();
//     newEntries[index] = { ...newEntries[index], [name]: value };
//     handleInputChange({
//       target: { name: "projects", value: newEntries },
//     });
//   };

//   const addNewProject = () => {
//     const newEntry = { title: "", link: "", startDate: "", endDate: "", description: "", techStack: "" };
//     append(newEntry);
//     handleInputChange({ target: { name: "projects", value: form.getValues("projects").concat([newEntry]) } });
//   };

//   const removeProject = (index: number) => {
//     remove(index);
//     const newEntries = form.getValues("projects");
//     if (currentAiIndex !== null && currentAiIndex >= newEntries.length) {
//       setCurrentAiIndex(newEntries.length - 1 >= 0 ? newEntries.length - 1 : null);
//     }
//     handleInputChange({ target: { name: "projects", value: newEntries } });
//   };

//   const generateProjectFromAI = async (index: number) => {
//     const proj = form.getValues("projects")[index];
//     if (!proj?.title) {
//       toast({ title: "Missing info", description: "Enter project title before using AI.", variant: "destructive" });
//       return;
//     }

//     setCurrentAiIndex(index);
//     setIsAiLoading(true);
//     try {
//       const text = await generateAISectionDescription(
//         `Project: ${proj.title}${proj.link ? ` (link: ${proj.link})` : ""}. Mention objective, your role, tech stack (${proj.techStack || "N/A"}), and impact in 3-5 concise lines suitable for a resume.`
//       );
//       form.setValue(`projects.${index}.description`, text, { shouldValidate: true });
//       handleInputChange({ target: { name: "projects", value: form.getValues("projects") } });

//       setTimeout(() => listRef?.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
//     } catch (err: any) {
//       console.error(err);
//       toast({ title: "AI error", description: "Could not generate project description", variant: "destructive" });
//     } finally {
//       setIsAiLoading(false);
//     }
//   };

//   const onSave = async (data: ProjectsFormValues) => {
//     setIsLoading(true);
//     const result = await addProjectsToResume(params.id, data.projects);

//     if (result.success) {
//       toast({ title: "Information saved.", description: "Projects updated successfully." });
//       handleInputChange({ target: { name: "projects", value: data.projects } });
//     } else {
//       toast({ title: "Uh Oh! Something went wrong.", description: result?.error, variant: "destructive" });
//     }

//     setIsLoading(false);
//   };

//   return (
//     <div>
//       <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
//         <h2 className="text-lg font-semibold">Projects</h2>
//         <p className="mt-1 text-sm text-slate-500">Add your notable projects</p>

//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
//             {fields.map((item, index) => (
//               <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
//                 <FormField control={form.control} name={`projects.${index}.title`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>Title:</FormLabel>
//                       <FormControl>
//                         <Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`projects.${index}.link`}>
//                   {({ field }) => (
//                     <FormItem>
//                       <FormLabel>Link (optional):</FormLabel>
//                       <FormControl>
//                         <Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`projects.${index}.startDate`}>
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

//                 <FormField control={form.control} name={`projects.${index}.endDate`}>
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

//                 <FormField control={form.control} name={`projects.${index}.techStack`}>
//                   {({ field }) => (
//                     <FormItem className="col-span-2">
//                       <FormLabel>Tech Stack (comma separated):</FormLabel>
//                       <FormControl>
//                         <Input {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>

//                 <FormField control={form.control} name={`projects.${index}.description`}>
//                   {({ field }) => (
//                     <FormItem className="col-span-2">
//                       <div className="flex justify-between items-end">
//                         <FormLabel>Description:</FormLabel>
//                         <Button variant="outline" size="sm" type="button" onClick={() => generateProjectFromAI(index)} disabled={isAiLoading} className="flex gap-2">
//                           {isAiLoading && currentAiIndex === index ? <Loader2 className="animate-spin" size={16} /> : <Brain className="h-4 w-4" />}
//                           Generate from AI
//                         </Button>
//                       </div>
//                       <FormControl>
//                         <Textarea {...field} onChange={(e) => { field.onChange(e); handleChange(index, e); }} rows={5} />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 </FormField>
//               </div>
//             ))}

//             <div className="mt-3 flex gap-2 justify-between">
//               <div className="flex gap-2">
//                 <Button variant="outline" onClick={addNewProject} type="button"><Plus className="size-4 mr-2" /> Add More</Button>
//                 <Button variant="outline" onClick={() => removeProject(fields.length - 1)} type="button"><Minus className="size-4 mr-2" /> Remove</Button>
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

// export default ProjectsForm;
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
import { addProjectsToResume } from "@/lib/actions/resume.actions";
import { generateAISectionDescription } from "@/lib/actions/gemini.actions"; // server action

/* If you already have a ProjectsValidationSchema in validations/resume.ts use it.
   Otherwise simple inline schema shown here for compile-time safety. */
const ProjectsValidationSchema = z.object({
  projects: z.array(
    z.object({
      title: z.string().min(1),
      link: z.string().url().optional(),
      startDate: z.string().optional(),
      endDate: z.string().optional(),
      description: z.string().optional(),
      techStack: z.string().optional(),
    })
  ),
});

type ProjectsFormValues = z.infer<typeof ProjectsValidationSchema>;

const ProjectsForm = ({ params }: { params: { id: string } }) => {
  const { formData, handleInputChange } = useFormContext();
  const { toast } = useToast();
  const listRef = useRef<HTMLDivElement | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [currentAiIndex, setCurrentAiIndex] = useState<number | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const form = useForm<ProjectsFormValues>({
    resolver: zodResolver(ProjectsValidationSchema),
    mode: "onChange",
    defaultValues: {
      projects:
        formData?.projects?.length > 0
          ? formData.projects
          : [
              {
                title: "",
                link: "",
                startDate: "",
                endDate: "",
                description: "",
                techStack: "",
              },
            ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "projects",
  });

  const handleChange = (
    index: number,
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
      | { target: { name: string; value: string } }
  ) => {
    const { name, value } = event.target;
    const newEntries = form.getValues("projects").slice();
    newEntries[index] = { ...newEntries[index], [name]: value };
    handleInputChange({
      target: { name: "projects", value: newEntries },
    });
  };

  const addNewProject = () => {
    const newEntry = {
      title: "",
      link: "",
      startDate: "",
      endDate: "",
      description: "",
      techStack: "",
    };
    append(newEntry);
    handleInputChange({
      target: { name: "projects", value: form.getValues("projects").concat([newEntry]) },
    });
  };

  const removeProject = (index: number) => {
    remove(index);
    const newEntries = form.getValues("projects");
    handleInputChange({ target: { name: "projects", value: newEntries } });
  };

  async function handleGenerateAI(index: number) {
    const project = form.getValues("projects")[index];
    if (!project.title) {
      toast({
        title: "Missing info",
        description: "Enter project title before using AI.",
        variant: "destructive",
      });
      return;
    }

    setCurrentAiIndex(index);
    setIsAiLoading(true);
    try {
      // pass a helpful prompt to server action
      const prompt = `Project: ${project.title}${project.techStack ? `; Tech: ${project.techStack}` : ""}${
        project.link ? `; Link: ${project.link}` : ""
      } — Write a concise 3-5 line description suitable for a resume.`;
      const text = await generateAISectionDescription(prompt);
      // server helper returns plain text (we assume). Put it in suggestions array for clicks.
      setAiSuggestions((prev) => [text, ...prev]);
      setTimeout(() => {
        listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    } catch (err: any) {
      toast({ title: "AI error", description: err?.message ?? "Could not generate text", variant: "destructive" });
    } finally {
      setIsAiLoading(false);
    }
  }

  const onSave = async (data: ProjectsFormValues) => {
    setIsLoading(true);
    try {
      const result = await addProjectsToResume(params.id, data.projects);
      if (result.success) {
        toast({ title: "Information saved.", description: "Projects updated successfully." });
        handleInputChange({ target: { name: "projects", value: data.projects } });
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
        <h2 className="text-lg font-semibold">Projects</h2>
        <p className="mt-1 text-sm text-slate-500">Add your projects</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSave)} className="mt-5">
            {fields.map((item, index) => (
              <div key={item.id} className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
                {/* Title */}
                <FormField
                  control={form.control}
                  name={`projects.${index}.title` as any} // <-- cast to any to avoid TS template literal mismatch
                  render={({ field }) => (
                    <FormItem className="">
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

                {/* Link */}
                <FormField
                  control={form.control}
                  name={`projects.${index}.link` as any}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Link (optional):</FormLabel>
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

                {/* Start date */}
                <FormField
                  control={form.control}
                  name={`projects.${index}.startDate` as any}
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
                          {/* simple calendar icon on right */}
                          {/* <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                            
                          </div> */}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* End date */}
                <FormField
                  control={form.control}
                  name={`projects.${index}.endDate` as any}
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
                          <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                            
                          </div>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Description (full width) */}
                <FormField
                  control={form.control}
                  name={`projects.${index}.description` as any}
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
                          {isAiLoading && currentAiIndex === index ? (
                            <Loader2 size={16} className="animate-spin" />
                          ) : (
                            <Brain className="h-4 w-4" />
                          )}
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

                {/* Tech stack */}
                <FormField
                  control={form.control}
                  name={`projects.${index}.techStack` as any}
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel>Tech Stack (optional):</FormLabel>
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
              </div>
            ))}

            <div className="mt-3 flex gap-2 justify-between">
              <div className="flex gap-2">
                <Button variant="outline" onClick={addNewProject} type="button">
                  <Plus className="size-4 mr-2" /> Add More
                </Button>
                <Button variant="outline" onClick={() => removeProject(fields.length - 1)} type="button">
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
                form.setValue(`projects.${currentAiIndex}.description`, sugg, { shouldValidate: true });
                handleInputChange({ target: { name: "projects", value: form.getValues("projects") } });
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

export default ProjectsForm;
