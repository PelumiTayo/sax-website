"use client";

import { useEffect, useRef, useState } from "react";
import { eventTypes, opportunities } from "@/content/booking";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "sent" | "failed";
type Errors = Partial<Record<string, string>>;

const text = (data: FormData, key: string) => String(data.get(key) ?? "").trim();

function check(data: FormData): Errors {
  const errors: Errors = {};
  const type = text(data, "eventType");
  if (!type) errors.eventType = "Pick one.";
  if (!text(data, "name")) errors.name = "Add your name.";
  const email = text(data, "email");
  if (!email) errors.email = "Add your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Check this email address.";
  if (eventTypes.has(type)) {
    if (!text(data, "date")) errors.date = "Add a date.";
    if (!text(data, "location")) errors.location = "Add a city or venue.";
  }
  if (!text(data, "message")) errors.message = "A sentence is plenty.";
  return errors;
}

export function BookingForm() {
  const [type, setType] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const thanks = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") thanks.current?.focus();
  }, [status]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (text(data, "company_website")) return setStatus("sent"); // honeypot

    const found = check(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    data.delete("company_website");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        // Web3Forms' bot filter wants JSON rather than multipart.
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          access_key: site.formAccessKey,
          subject: `New booking inquiry: ${type}`,
          from_name: text(data, "name"),
        }),
      });
      const result = await res.json().catch(() => null);
      setStatus(result?.success ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="flex min-h-[50vh] flex-col justify-center">
        <h2 ref={thanks} tabIndex={-1} className="type-head text-brown outline-none">Thank you. I’ll be in touch.</h2>
      </div>
    );
  }

  const field = (name: string) => ({
    name,
    error: errors[name],
    onInput: () => errors[name] && setErrors((p) => ({ ...p, [name]: undefined })),
  });
  const isEvent = eventTypes.has(type);

  return (
    <form onSubmit={submit} noValidate className="text-ink">
      <fieldset aria-describedby={errors.eventType ? "eventType-error" : undefined}>
        <legend className="text-sm font-bold">What’s it for?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {opportunities.map((o) => (
            <label key={o} className="cursor-pointer">
              <input
                type="radio"
                name="eventType"
                value={o}
                checked={type === o}
                onChange={() => {
                  setType(o);
                  setErrors((p) => ({ ...p, eventType: undefined }));
                }}
                className="peer sr-only"
              />
              <span className="flex min-h-11 items-center rounded-full border-2 border-brown px-5 font-bold tracking-tight text-brown transition-colors hover:bg-amber peer-checked:bg-brown peer-checked:text-cream peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2">
                {o}
              </span>
            </label>
          ))}
        </div>
        <Problem id="eventType-error" message={errors.eventType} />
      </fieldset>

      <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <Field label="Name" autoComplete="name" {...field("name")} />
        <Field label="Email" type="email" autoComplete="email" {...field("email")} />
        <Field label={isEvent ? "Date" : "Date (optional)"} type="date" {...field("date")} />
        <Field label={isEvent ? "City or venue" : "City or venue (optional)"} {...field("location")} />
        <Field label="Details" multiline className="sm:col-span-2" {...field("message")} />
        <Field label="Budget (optional)" className="sm:col-span-2" {...field("budget")} />
      </div>

      <div aria-hidden className="absolute left-[-9999px]">
        <label>Company website<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <button type="submit" disabled={status === "sending"} className="btn [--btn-bg:var(--color-brown)] [--btn-fg:var(--color-cream)]">
          {status === "sending" ? "Sending" : "Send"}
        </button>
        {status === "failed" && (
          <p role="alert" className="type-note max-w-[26rem]">
            That didn’t send. Your answers are still here, so try again, or email{" "}
            <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}

function Problem({ id, message }: { id: string; message?: string }) {
  return message ? <p id={id} className="mt-2 text-sm font-bold text-brown">{message}</p> : null;
}

function Field({
  label, name, error, multiline, className, ...rest
}: {
  label: string;
  name: string;
  error?: string;
  multiline?: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement> & React.TextareaHTMLAttributes<HTMLTextAreaElement>, "name">) {
  const shared = {
    id: `field-${name}`,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${name}-error` : undefined,
    className: cn(
      "mt-1 block min-h-12 w-full rounded-none border-b-2 bg-transparent py-2 font-serif text-xl outline-none transition-[border-width] focus:border-b-4",
      error ? "border-brown border-b-4" : "border-ink",
    ),
  };
  return (
    <div className={className}>
      <label htmlFor={shared.id} className="text-sm font-bold">{label}</label>
      {multiline ? <textarea rows={2} {...shared} {...rest} /> : <input {...shared} {...rest} />}
      <Problem id={`${name}-error`} message={error} />
    </div>
  );
}
