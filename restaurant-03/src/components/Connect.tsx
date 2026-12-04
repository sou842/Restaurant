"use client";

import { useState } from "react";
import { Heading } from "./ui";

export default function Connect() {
  const [done, setDone] = useState(false);
  return (
    <section id="connect" className="bg-mint px-6 py-24 text-center sm:px-10 lg:px-14">
      <Heading className="text-[clamp(36px,5vw,68px)]">Let&apos;s connect with us</Heading>
      {done ? (
        <p className="mt-8 text-[13px]">Thank you for subscribing!</p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="mx-auto mt-8 flex max-w-[420px] flex-col gap-2 sm:flex-row">
          <input type="email" required placeholder="Enter your e-mail" className="h-11 flex-1 rounded-full border border-ink/60 bg-transparent px-5 text-[11px] outline-none focus:border-leaf" />
          <button className="h-11 rounded-full bg-ink px-6 text-[10px] uppercase text-white hover:opacity-85">Subscribe now</button>
        </form>
      )}
    </section>
  );
}
