"use client";

import { useState } from "react";
import { contact } from "@/data/site";
import { ChevronDown } from "./icons";

const field = "mt-1.5 w-full border border-line bg-white px-4";

const inputs = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", required: true },
  { name: "company", label: "Company", type: "text", autoComplete: "organization", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel", required: false },
];

/** Design preview: checks the fields but does not send them anywhere yet. */
export function SponsorForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div role="status" className="border-t-4 border-brand bg-white p-6 shadow-card lg:p-8">
        <h2 className="heading text-2xl lg:text-3xl">Form complete</h2>
        <p className="mt-3">
          This is a design preview, so your details were not sent or saved. To talk to Louth GAA
          about sponsorship now, email{" "}
          <a href={`mailto:${contact.operations}`} className="break-all underline hover:text-brand">
            {contact.operations}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setDone(false)}
          className="mt-6 min-h-11 bg-brand px-6 font-bold text-white transition-colors hover:bg-brand-dark"
        >
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="grid gap-5 border-t-4 border-brand bg-white p-6 shadow-card sm:grid-cols-2 lg:p-8"
    >
      {inputs.map(({ label, ...input }) => (
        <label key={input.name} className="font-bold">
          {label}
          <input {...input} className={`${field} h-12 font-normal`} />
        </label>
      ))}
      <label className="font-bold sm:col-span-2">
        What are you interested in?
        <span className="relative block">
          <select name="interest" className={`dropdown ${field} h-12 font-normal`}>
            <option>Official partner</option>
            <option>Competition sponsor</option>
            <option>Match day or programme advertising</option>
            <option>Something else</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 bottom-4 size-4" />
        </span>
      </label>
      <label className="font-bold sm:col-span-2">
        Message
        <textarea name="message" rows={5} required className={`${field} py-3 font-normal`} />
      </label>
      <button
        type="submit"
        className="min-h-12 justify-self-start bg-brand px-8 font-bold text-white transition-colors hover:bg-brand-dark"
      >
        Submit
      </button>
    </form>
  );
}
