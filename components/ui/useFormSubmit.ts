"use client";

import { useState, type FormEvent } from "react";

export const useFormSubmit = () => {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 550);
  };

  return {
    submitting,
    submitted,
    onSubmit,
    reset: () => setSubmitted(false),
  };
};
