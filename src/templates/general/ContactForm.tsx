"use client";

import { FormEvent } from "react";
import { PaperAirplaneIcon } from "@heroicons/react/20/solid";

type ContactFormProps = {
  email: string;
  labels: {
    title: string;
    name: string;
    email: string;
    phone: string;
    topic: string;
    topics: string[];
    message: string;
    submit: string;
    subject: string;
  };
};

const inputClass =
  "w-full rounded-xl bg-neutral-50 px-4 py-3.5 text-sm text-neutral-900 outline-none ring-1 ring-inset ring-neutral-200 transition placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-brand";

// Demo contact form: opens the visitor's mail client with the message filled in
export default function ContactForm({ email, labels }: ContactFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `${labels.name}: ${data.get("name")}`,
      `${labels.email}: ${data.get("email")}`,
      `${labels.phone}: ${data.get("phone")}`,
      `${labels.topic}: ${data.get("topic")}`,
      "",
      `${data.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(labels.subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] bg-white p-6 shadow-2xl shadow-neutral-900/10 ring-1 ring-neutral-900/5 sm:p-10"
    >
      <h3 className="font-display text-2xl font-semibold tracking-tight">{labels.title}</h3>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium">{labels.name}</span>
          <input name="name" required autoComplete="name" className={inputClass} />
        </label>
        <label>
          <span className="mb-1.5 block text-sm font-medium">{labels.email}</span>
          <input name="email" type="email" required autoComplete="email" className={inputClass} />
        </label>
        <label>
          <span className="mb-1.5 block text-sm font-medium">{labels.phone}</span>
          <input name="phone" type="tel" autoComplete="tel" className={inputClass} />
        </label>
        <label className="sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium">{labels.topic}</span>
          <select name="topic" defaultValue={labels.topics[0]} className={inputClass}>
            {labels.topics.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium">{labels.message}</span>
          <textarea name="message" rows={5} required className={`${inputClass} resize-none`} />
        </label>
      </div>
      <button
        type="submit"
        className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 text-sm font-semibold text-on-brand transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/30"
      >
        {labels.submit}
        <PaperAirplaneIcon className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
    </form>
  );
}
