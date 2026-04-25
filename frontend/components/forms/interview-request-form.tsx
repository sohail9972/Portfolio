"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitInterviewRequest } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  recruiter_name: z.string().min(2),
  recruiter_email: z.string().email(),
  company: z.string().min(2),
  role: z.string().min(2),
  preferred_date: z.string().min(4),
  notes: z.string().min(10)
});

type Values = z.infer<typeof schema>;

export function InterviewRequestForm() {
  const [status, setStatus] = useState<string>("");
  const [error, setError] = useState<string>("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: Values) => {
    try {
      setError("");
      const result = await submitInterviewRequest(values);
      setStatus(result.message);
      reset();
    } catch (err) {
      setStatus("");
      setError(err instanceof Error ? err.message : "Unable to submit interview request right now.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="recruiter_name">Recruiter Name</Label>
          <Input id="recruiter_name" {...register("recruiter_name")} />
          {errors.recruiter_name && <p className="text-sm text-destructive">{errors.recruiter_name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="recruiter_email">Recruiter Email</Label>
          <Input id="recruiter_email" type="email" {...register("recruiter_email")} />
          {errors.recruiter_email && <p className="text-sm text-destructive">{errors.recruiter_email.message}</p>}
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" {...register("company")} />
          {errors.company && <p className="text-sm text-destructive">{errors.company.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="role">Role</Label>
          <Input id="role" {...register("role")} />
          {errors.role && <p className="text-sm text-destructive">{errors.role.message}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="preferred_date">Preferred Date</Label>
        <Input id="preferred_date" placeholder="2026-05-01 15:00 IST" {...register("preferred_date")} />
        {errors.preferred_date && <p className="text-sm text-destructive">{errors.preferred_date.message}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" {...register("notes")} />
        {errors.notes && <p className="text-sm text-destructive">{errors.notes.message}</p>}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Request Interview"}
      </Button>
      {status && <p className="text-sm text-primary">{status}</p>}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </form>
  );
}
