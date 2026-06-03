// components/settings/CgpaVerifier.tsx
"use client";

import React, { useState } from "react";
import { useFormContext } from "@/lib/context/FormProvider";
import { useToast } from "@/components/ui/use-toast";
import { verifyCgpaApi } from "@/lib/api/verifyCgpa";

export default function CgpaVerifier() {
  const { formData, handleInputChange } = useFormContext();
  const { toast } = useToast();

  const [usn, setUsn] = useState(formData?.usn ?? "");
  const [name, setName] = useState(formData?.fullName ?? "");
  const [cgpa, setCgpa] = useState<string>(formData?.cgpa ? String(formData.cgpa) : "");
  const [isLoading, setIsLoading] = useState(false);

  const resumeId = formData?.resumeId; // ensure your formData has resumeId

  async function onVerify(e?: React.FormEvent) {
    e?.preventDefault();
    setIsLoading(true);
    try {
      const { status, body } = await verifyCgpaApi({ usn, name, cgpa, resumeId });
      if (body?.valid) {
        // mark verified locally (so preview shows immediately)
        handleInputChange({ target: { name: "cgpa", value: body.officialCgpa } });
        handleInputChange({ target: { name: "cgpaVerified", value: true } });
        toast({ title: "Verified", description: "CGPA verified and will appear on the resume." });
      } else {
        // not valid -> ensure resume hides cgpa
        handleInputChange({ target: { name: "cgpaVerified", value: false } });
        handleInputChange({ target: { name: "cgpa", value: "" } });

        // if server returned officialCgpa, show helpful message
        const msg = body?.message ?? "Verification failed. CGPA will not be shown.";
        toast({ title: "Not verified", description: msg, variant: "destructive" });
      }
    } catch (err: any) {
      toast({ title: "Error", description: err?.message ?? "Verification failed", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  }

  // also allow "clear verification" action - to hide CGPA immediately
  function clearVerification() {
    handleInputChange({ target: { name: "cgpaVerified", value: false } });
    handleInputChange({ target: { name: "cgpa", value: "" } });
    toast({ title: "Cleared", description: "CGPA hidden from resume." });
  }

  return (
    <div className="p-4 bg-white rounded shadow border">
      <h3 className="font-semibold mb-2">Verify CGPA</h3>
      <form onSubmit={onVerify} className="grid grid-cols-1 gap-2">
        <div>
          <label className="block text-xs font-medium">USN</label>
          <input value={usn} onChange={(e) => setUsn(e.target.value)} className="w-full px-2 py-1 border rounded" />
        </div>
        <div>
          <label className="block text-xs font-medium">Full Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-2 py-1 border rounded" />
        </div>
        <div>
          <label className="block text-xs font-medium">CGPA</label>
          <input value={cgpa} onChange={(e) => setCgpa(e.target.value)} className="w-full px-2 py-1 border rounded" />
        </div>

        <div className="flex gap-2 mt-2">
          <button type="submit" disabled={isLoading} className="px-3 py-1 bg-primary-700 text-white rounded">
            {isLoading ? "Verifying..." : "Verify & Save"}
          </button>

          <button type="button" onClick={clearVerification} className="px-3 py-1 border rounded">
            Clear / Hide CGPA
          </button>
        </div>
      </form>
    </div>
  );
}

