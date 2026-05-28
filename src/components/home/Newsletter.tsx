import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";

export function Newsletter() {
  const [email, setEmail] = useState("");
  return (
    <section className="container-px mx-auto max-w-7xl mt-24 md:mt-32">
      <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-16 bg-gradient-to-br from-secondary via-[oklch(0.92_0.025_75)] to-[oklch(0.85_0.045_75)]">
        <div className="grid md:grid-cols-2 gap-8 items-center relative z-10">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">The list</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl leading-[0.95]">
              Stay updated with latest <span className="italic font-normal">fashion trends</span>.
            </h2>
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); toast.success("You're on the list."); setEmail(""); }}
            className="flex flex-col sm:flex-row gap-2 bg-background rounded-[2rem] sm:rounded-full p-1.5 border border-border w-full md:max-w-md md:ml-auto"
          >
            <Input
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 h-11 px-4 flex-1"
            />
            <Button type="submit" className="rounded-full bg-foreground text-background h-11 px-6 w-full sm:w-auto">
              Subscribe
            </Button>
          </form>
        </div>
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-foreground/5 blur-3xl" />
      </div>
    </section>
  );
}
