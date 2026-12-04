const base = "w-full rounded-md border border-ink/15 bg-white px-4 text-[14px] outline-none focus:border-brand placeholder:text-ink/40";
export const Input = (p: React.InputHTMLAttributes<HTMLInputElement>) => <input {...p} className={`${base} h-12`} />;
export const Select = (p: React.SelectHTMLAttributes<HTMLSelectElement>) => <select {...p} className={`${base} h-12`} />;
export const Textarea = (p: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea {...p} className={`${base} py-3`} />;
export const SubmitBtn = ({ children }: { children: React.ReactNode }) => (
  <button type="button" className="rounded-lg bg-brand px-7 py-3.5 text-[12px] font-semibold uppercase text-white hover:opacity-90">{children}</button>
);
