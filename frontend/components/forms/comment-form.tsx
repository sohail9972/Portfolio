"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitRecruiterComment } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  recruiter_name: z.string().min(2),
  company: z.string().min(2),
  comment: z.string().min(10)
});

type Values = z.infer<typeof schema>;

export function CommentForm() {
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: Values) => {
    try {
      setError("");
      const result = await submitRecruiterComment(values);
      setStatus(result.message);
      reset();
    } catch (err) {
      setStatus("");
      setError(err instanceof Error ? err.message : "Unable to send recruiter comment right now.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="recruiter_name">Name</Label>
          <Input id="recruiter_name" {...register("recruiter_name")} />
          {errors.recruiter_name && <p className="text-sm text-destructive">{errors.recruiter_name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" {...register("company")} />
          {errors.company && <p className="text-sm text-destructive">{errors.company.message}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="comment">Comment</Label>
        <Textarea id="comment" {...register("comment")} />
        {errors.comment && <p className="text-sm text-destructive">{errors.comment.message}</p>}
      </div>
      <Button type="submit" variant="secondary" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Leave Recruiter Comment"}
      </Button>
      {status && <p className="text-sm text-primary">{status}</p>}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </form>
  );
}
