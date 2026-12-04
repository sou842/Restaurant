export default function Newsletter() {
  return (
    <section className="bg-cream px-5 py-24 text-center">
      <p className="text-[11px] font-medium uppercase">Subscribe to Newsletter</p>
      <h2 className="mx-auto mt-5 max-w-[620px] font-serif text-[44px] leading-tight">
        Satisfaction is having more of Soon Find the tastiest dishes
      </h2>
      <form className="mx-auto mt-10 flex h-12 max-w-[440px] items-center rounded-md bg-white pl-4 pr-1.5 shadow-sm">
        <input type="email" placeholder="Enter your email" className="w-full bg-transparent text-[14px] outline-none placeholder:text-ink/40" />
        <button type="button" className="rounded-md bg-brand px-6 py-2.5 text-[13px] font-semibold text-white">Subscribe</button>
      </form>
    </section>
  );
}
