import { useEffect, useRef, useState } from "react";
import { BUDGETS, IMG, OCCASIONS } from "@/data";
import { Eyebrow, Img, Reveal, SectionHeading } from "@/components/ui";
import { cn } from "@/utils/cn";

type Values = {
  name: string;
  email: string;
  phone: string;
  location: string;
  date: string;
  occasion: string;
  budget: string;
  guests: string;
  notes: string;
  consent: boolean;
};

type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = {
  name: "",
  email: "",
  phone: "",
  location: "",
  date: "",
  occasion: "",
  budget: "",
  guests: "",
  notes: "",
  consent: false,
};

const MAX_FILES = 4;
const MAX_MB = 6;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "We'd love to know who we're baking for.";
  else if (v.name.trim().length < 2) e.name = "That looks a little short.";

  if (!v.email.trim()) e.email = "An email so Amelia can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.email.trim()))
    e.email = "Hmm — check that address.";

  if (!v.phone.trim()) e.phone = "A number for delivery-day logistics.";
  else if (v.phone.replace(/\D/g, "").length < 7)
    e.phone = "That doesn't look like a full number.";

  if (!v.location.trim()) e.location = "Where are we delivering?";

  if (!v.date) e.date = "Pick the date of your event.";
  else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const d = new Date(v.date + "T00:00:00");
    if (d < today) e.date = "That date has already happened.";
    else {
      const days = Math.round((+d - +today) / 86400000);
      if (days < 2) e.date = "We need at least 48 hours — call us for rushes.";
    }
  }

  if (!v.occasion) e.occasion = "What are we celebrating?";
  if (!v.budget) e.budget = "A range helps us design honestly.";
  if (v.notes.trim().length < 10)
    e.notes = "Tell us a little more — 10 characters minimum.";
  if (!v.consent) e.consent = "Please tick to continue.";
  return e;
}

export function OrderForm({ prefill }: { prefill: string }) {
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [files, setFiles] = useState<{ file: File; url: string }[]>([]);
  const [fileError, setFileError] = useState("");
  const [drag, setDrag] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const notesRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!prefill) return;
    setV((s) => ({ ...s, notes: prefill }));
    setTimeout(() => {
      notesRef.current?.focus();
      notesRef.current?.setSelectionRange(prefill.length, prefill.length);
    }, 700);
  }, [prefill]);

  const set = (k: keyof Values, val: string | boolean) => {
    setV((s) => ({ ...s, [k]: val }));
    if (touched[k]) {
      const next = validate({ ...v, [k]: val } as Values);
      setErrors((e) => ({ ...e, [k]: next[k] }));
    }
  };

  const blur = (k: keyof Values) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((e) => ({ ...e, [k]: validate(v)[k] }));
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    setFileError("");
    const incoming = Array.from(list);
    const valid: { file: File; url: string }[] = [];
    for (const f of incoming) {
      if (!f.type.startsWith("image/") && f.type !== "application/pdf") {
        setFileError(`"${f.name}" isn't an image or PDF.`);
        continue;
      }
      if (f.size > MAX_MB * 1024 * 1024) {
        setFileError(`"${f.name}" is over ${MAX_MB}MB.`);
        continue;
      }
      valid.push({ file: f, url: URL.createObjectURL(f) });
    }
    setFiles((prev) => {
      const merged = [...prev, ...valid];
      if (merged.length > MAX_FILES) {
        setFileError(`Up to ${MAX_FILES} references, please.`);
        return merged.slice(0, MAX_FILES);
      }
      return merged;
    });
  };

  const removeFile = (i: number) =>
    setFiles((prev) => {
      URL.revokeObjectURL(prev[i].url);
      return prev.filter((_, idx) => idx !== i);
    });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = validate(v);
    setErrors(next);
    setTouched(
      Object.keys(EMPTY).reduce((a, k) => ({ ...a, [k]: true }), {}),
    );
    if (Object.keys(next).length) {
      const first = document.querySelector<HTMLElement>("[data-invalid='true']");
      first?.scrollIntoView({ behavior: "smooth", block: "center" });
      first?.focus?.();
      return;
    }
    setStatus("sending");
    setTimeout(() => setStatus("done"), 1400);
  };

  const err = (k: keyof Values) => (touched[k] ? errors[k] : undefined);

  const minDate = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().slice(0, 10);
  })();

  return (
    <section id="order" className="paper-dark relative overflow-hidden py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* left rail */}
          <div>
            <Reveal>
              <Eyebrow tone="cream">Start an order</Eyebrow>
              <SectionHeading
                align="left"
                tone="light"
                script="Tell me everything"
                title="Let's make something"
                intro="The more you tell me, the closer the first sketch lands. Colours, the venue's light, your grandmother's favourite flower — all of it useful."
              />
            </Reveal>

            <Reveal delay={90}>
              <div className="mt-10 overflow-hidden rounded-2xl border border-cream-100/10">
                <Img
                  src={IMG.cateringSpread}
                  alt="Styled dessert table with tarts and pastries"
                  ratio="aspect-[5/3]"
                />
              </div>
            </Reveal>

            <Reveal delay={130}>
              <dl className="mt-9 space-y-5">
                {[
                  ["Reply time", "Within 24 hours, personally"],
                  ["Lead time", "48h pastry · 7 days cakes · 3 mo weddings"],
                  ["Deposit", "30% to hold your date"],
                  ["Tastings", "Fridays, by appointment"],
                ].map(([k, val]) => (
                  <div key={k} className="flex gap-5 border-b border-cream-100/10 pb-4">
                    <dt className="w-28 shrink-0 text-[10px] tracking-[0.24em] text-cream-200/45 uppercase">
                      {k}
                    </dt>
                    <dd className="text-[13.5px] font-light text-cream-100/85">
                      {val}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* form */}
          <Reveal delay={60}>
            <div className="relative rounded-[1.75rem] border border-cream-100/12 bg-cream-50/[0.04] p-6 backdrop-blur-sm sm:p-9">
              {status === "done" ? (
                <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold-400/40 bg-gold-400/10">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#d4b263" strokeWidth="1.4">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <h3 className="font-script mt-6 text-4xl text-gold-400">
                    Thank you, {v.name.split(" ")[0]}
                  </h3>
                  <p className="font-serif mt-3 text-2xl text-cream-50">
                    Your enquiry is in the oven.
                  </p>
                  <p className="mt-4 max-w-md text-[14.5px] leading-relaxed font-light text-cream-200/70">
                    Amelia reads every one herself — usually with coffee, always
                    within 24 hours. Expect a reply at{" "}
                    <span className="text-cream-50">{v.email}</span> with sketch
                    ideas, availability for{" "}
                    <span className="text-cream-50">
                      {new Date(v.date + "T00:00:00").toLocaleDateString(
                        undefined,
                        { day: "numeric", month: "long", year: "numeric" },
                      )}
                    </span>
                    , and a proper quote.
                  </p>
                  <button
                    onClick={() => {
                      setV(EMPTY);
                      setFiles([]);
                      setTouched({});
                      setErrors({});
                      setStatus("idle");
                    }}
                    className="mt-8 rounded-full border border-cream-100/25 px-7 py-3.5 text-[11px] tracking-[0.22em] text-cream-100 uppercase transition-colors hover:bg-cream-50 hover:text-cocoa-900"
                  >
                    Start another
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Your name" error={err("name")} required>
                      <input
                        className={cn("field", err("name") && "field-error")}
                        placeholder="Amelia Novak"
                        value={v.name}
                        data-invalid={!!err("name")}
                        onChange={(e) => set("name", e.target.value)}
                        onBlur={() => blur("name")}
                      />
                    </Field>
                    <Field label="Email" error={err("email")} required>
                      <input
                        type="email"
                        className={cn("field", err("email") && "field-error")}
                        placeholder="you@example.com"
                        value={v.email}
                        data-invalid={!!err("email")}
                        onChange={(e) => set("email", e.target.value)}
                        onBlur={() => blur("email")}
                      />
                    </Field>
                    <Field label="Phone" error={err("phone")} required>
                      <input
                        type="tel"
                        className={cn("field", err("phone") && "field-error")}
                        placeholder="(555) 012 3456"
                        value={v.phone}
                        data-invalid={!!err("phone")}
                        onChange={(e) => set("phone", e.target.value)}
                        onBlur={() => blur("phone")}
                      />
                    </Field>
                    <Field
                      label="Delivery location"
                      error={err("location")}
                      required
                    >
                      <input
                        className={cn("field", err("location") && "field-error")}
                        placeholder="Venue or address, city"
                        value={v.location}
                        data-invalid={!!err("location")}
                        onChange={(e) => set("location", e.target.value)}
                        onBlur={() => blur("location")}
                      />
                    </Field>
                    <Field label="Event date" error={err("date")} required>
                      <input
                        type="date"
                        min={minDate}
                        className={cn("field", err("date") && "field-error")}
                        value={v.date}
                        data-invalid={!!err("date")}
                        onChange={(e) => set("date", e.target.value)}
                        onBlur={() => blur("date")}
                      />
                    </Field>
                    <Field label="Guest count" hint="optional">
                      <input
                        type="number"
                        min="1"
                        className="field"
                        placeholder="e.g. 45"
                        value={v.guests}
                        onChange={(e) => set("guests", e.target.value)}
                      />
                    </Field>
                  </div>

                  <Field label="Occasion" error={err("occasion")} required>
                    <div className="flex flex-wrap gap-2">
                      {OCCASIONS.map((o) => (
                        <button
                          key={o}
                          type="button"
                          data-invalid={!!err("occasion")}
                          onClick={() => {
                            set("occasion", o);
                            setTouched((t) => ({ ...t, occasion: true }));
                            setErrors((e) => ({ ...e, occasion: undefined }));
                          }}
                          className={cn(
                            "rounded-full border px-4 py-2.5 text-[12px] transition-all duration-400",
                            v.occasion === o
                              ? "border-transparent bg-gold-400 text-cocoa-900"
                              : "border-cream-100/20 text-cream-200/75 hover:border-cream-100/50 hover:text-cream-50",
                          )}
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                  </Field>

                  <Field label="Budget range" error={err("budget")} required>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {BUDGETS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          data-invalid={!!err("budget")}
                          onClick={() => {
                            set("budget", b);
                            setTouched((t) => ({ ...t, budget: true }));
                            setErrors((e) => ({ ...e, budget: undefined }));
                          }}
                          className={cn(
                            "rounded-lg border px-3 py-3 text-[12px] tabular-nums transition-all duration-400",
                            v.budget === b
                              ? "border-terra-400 bg-terra-500/20 text-cream-50"
                              : "border-cream-100/15 text-cream-200/70 hover:border-cream-100/40",
                          )}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </Field>

                  <Field
                    label="Design notes"
                    error={err("notes")}
                    required
                    hint={`${v.notes.length} characters`}
                  >
                    <textarea
                      ref={notesRef}
                      rows={6}
                      className={cn(
                        "field resize-y font-light",
                        err("notes") && "field-error",
                      )}
                      placeholder="Flavours you love, colours, the venue, any allergies, a link to a photo that made you gasp…"
                      value={v.notes}
                      data-invalid={!!err("notes")}
                      onChange={(e) => set("notes", e.target.value)}
                      onBlur={() => blur("notes")}
                    />
                  </Field>

                  {/* upload */}
                  <Field label="Inspiration uploads" hint="jpg, png or pdf · max 4 · 6MB each">
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDrag(true);
                      }}
                      onDragLeave={() => setDrag(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDrag(false);
                        addFiles(e.dataTransfer.files);
                      }}
                      onClick={() => inputRef.current?.click()}
                      className={cn(
                        "cursor-pointer rounded-xl border border-dashed p-7 text-center transition-all duration-400",
                        drag
                          ? "border-gold-400 bg-gold-400/10"
                          : "border-cream-100/25 hover:border-cream-100/50 hover:bg-cream-50/[0.03]",
                      )}
                    >
                      <input
                        ref={inputRef}
                        type="file"
                        accept="image/*,application/pdf"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                          addFiles(e.target.files);
                          e.target.value = "";
                        }}
                      />
                      <svg
                        className="mx-auto mb-3 text-cream-200/50"
                        width="26"
                        height="26"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      >
                        <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5" />
                        <path d="M3 15v3.5A1.5 1.5 0 004.5 20h15a1.5 1.5 0 001.5-1.5V15" />
                      </svg>
                      <p className="text-[13px] text-cream-100/85">
                        Drop reference images here, or{" "}
                        <span className="text-gold-400 underline underline-offset-4">
                          browse
                        </span>
                      </p>
                      <p className="mt-1 text-[11px] font-light text-cream-200/45">
                        Pinterest screenshots absolutely welcome
                      </p>
                    </div>

                    {fileError && (
                      <p className="mt-2 text-[12px] text-terra-300">{fileError}</p>
                    )}

                    {files.length > 0 && (
                      <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {files.map((f, i) => (
                          <li
                            key={f.url}
                            className="group relative overflow-hidden rounded-lg border border-cream-100/15 bg-cocoa-900/40"
                          >
                            {f.file.type.startsWith("image/") ? (
                              <img
                                src={f.url}
                                alt={f.file.name}
                                className="aspect-square w-full object-cover"
                              />
                            ) : (
                              <div className="flex aspect-square w-full items-center justify-center text-[10px] tracking-widest text-cream-200/60 uppercase">
                                PDF
                              </div>
                            )}
                            <button
                              type="button"
                              onClick={() => removeFile(i)}
                              aria-label={`Remove ${f.file.name}`}
                              className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-cocoa-900/80 text-cream-100 opacity-0 transition-opacity group-hover:opacity-100"
                            >
                              <svg width="9" height="9" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path d="M1 1l12 12M13 1L1 13" />
                              </svg>
                            </button>
                            <p className="truncate bg-cocoa-900/70 px-2 py-1 text-[9.5px] text-cream-200/70">
                              {f.file.name}
                            </p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </Field>

                  <label
                    className="flex cursor-pointer items-start gap-3 pt-1"
                    data-invalid={!!err("consent")}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors",
                        v.consent
                          ? "border-gold-400 bg-gold-400 text-cocoa-900"
                          : err("consent")
                            ? "border-terra-300"
                            : "border-cream-100/30",
                      )}
                    >
                      {v.consent && (
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      )}
                    </span>
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={v.consent}
                      onChange={(e) => {
                        set("consent", e.target.checked);
                        setTouched((t) => ({ ...t, consent: true }));
                        setErrors((er) => ({
                          ...er,
                          consent: e.target.checked
                            ? undefined
                            : "Please tick to continue.",
                        }));
                      }}
                    />
                    <span className="text-[12.5px] leading-relaxed font-light text-cream-200/70">
                      I'm happy for Flour &amp; Fire to contact me about this
                      enquiry. No newsletters unless I ask.
                      {err("consent") && (
                        <span className="mt-1 block text-terra-300">
                          {err("consent")}
                        </span>
                      )}
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group relative mt-2 flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-terra-600 px-8 py-4.5 text-[11px] font-medium tracking-[0.24em] text-cream-50 uppercase transition-all duration-500 hover:bg-terra-500 disabled:opacity-70"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cream-50/25 to-transparent transition-transform duration-[900ms] group-hover:translate-x-full" />
                    {status === "sending" ? (
                      <>
                        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-cream-50/30 border-t-cream-50" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send my enquiry
                        <svg className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4">
                          <path d="M1 6h9M6.5 2l4 4-4 4" />
                        </svg>
                      </>
                    )}
                  </button>

                  {Object.keys(errors).filter((k) => errors[k as keyof Values])
                    .length > 0 &&
                    Object.keys(touched).length > 3 && (
                      <p className="text-center text-[12px] text-terra-300">
                        A few fields still need you — they're marked above.
                      </p>
                    )}
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
  error,
  hint,
  required,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
  hint?: string;
  required?: boolean;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label className="text-[10px] tracking-[0.24em] text-cream-200/60 uppercase">
          {label}
          {required && <span className="ml-1 text-terra-400">*</span>}
        </label>
        {hint && (
          <span className="text-[10px] font-light text-cream-200/35">{hint}</span>
        )}
      </div>
      {children}
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-terra-300">
          <span className="inline-block h-1 w-1 rounded-full bg-terra-300" />
          {error}
        </p>
      )}
    </div>
  );
}
