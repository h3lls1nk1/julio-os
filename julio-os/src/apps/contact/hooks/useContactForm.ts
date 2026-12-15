import { useState } from "react";

import type {
  ContactFormData,
  ContactFormErrors,
  ContactFormStatus,
} from "../types";

import {
  loadContactDraft,
  saveContactDraft,
  removeContactDraft,
} from "../contactDraft";

import { profile } from "../../../data/profile";

const initialForm: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export const MESSAGE_MAX_LENGTH = 2000;

export function useContactForm() {
  const [form, setForm] = useState<ContactFormData>(
    () => loadContactDraft() ?? initialForm,
  );

  const [errors, setErrors] = useState<ContactFormErrors>({});

  const [status, setStatus] = useState<ContactFormStatus>("idle");

  const [draftStatus, setDraftStatus] = useState<"empty" | "saved" | "error">(
    () =>
      Object.values(form).some((value) => value.trim()) ? "saved" : "empty",
  );

  const hasContent = Object.values(form).some(
    (value) => value.trim().length > 0,
  );

  const updateField = (field: keyof ContactFormData, value: string) => {
    const updatedForm = {
      ...form,
      [field]: value,
    };

    setForm(updatedForm);

    const containsData = Object.values(updatedForm).some(
      (content) => content.trim().length > 0,
    );

    if (containsData) {
      const saved = saveContactDraft(updatedForm);

      setDraftStatus(saved ? "saved" : "error");
    } else {
      const removed = removeContactDraft();

      setDraftStatus(removed ? "empty" : "error");
    }

    setErrors((previous) => {
      const updated = { ...previous };

      delete updated[field];

      return updated;
    });

    setStatus("idle");
  };

  const validate = () => {
    const newErrors: ContactFormErrors = {};

    if (form.name.trim().length < 2) {
      newErrors.name = "Introduce tu nombre.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Introduce un correo válido.";
    }

    if (form.subject.trim().length < 3) {
      newErrors.subject = "Introduce un asunto.";
    }

    if (form.message.trim().length < 10) {
      newErrors.message = "El mensaje debe tener al menos 10 caracteres.";
    }

    if (form.message.length > MESSAGE_MAX_LENGTH) {
      newErrors.message = "El mensaje supera el límite permitido.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    const removed = removeContactDraft();

    setForm(initialForm);
    setErrors({});
    setStatus("idle");
    setDraftStatus(removed ? "empty" : "error");
  };

  const submitForm = () => {
    if (!validate()) return;

    const subject = encodeURIComponent(form.subject.trim());

    const body = encodeURIComponent(
      `${form.message.trim()}\n\n` +
        `${form.name.trim()}\n` +
        `${form.email.trim()}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return {
    form,
    errors,
    status,
    draftStatus,
    hasContent,
    updateField,
    resetForm,
    submitForm,
  };
}
