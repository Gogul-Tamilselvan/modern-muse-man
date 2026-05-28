import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Maisön" },
      { name: "description", content: "Reach the Maisön studio. Mumbai flagship, customer care, press." },
      { property: "og:title", content: "Contact Maisön" },
      { property: "og:description", content: "Mumbai flagship, customer care, press." },
    ],
  }),
});

function Contact() {
  return (
    <section className="container-px mx-auto max-w-7xl pt-32 md:pt-40">
      <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">Get in touch</p>
      <h1 className="mt-2 font-display text-5xl md:text-7xl leading-[0.95]">Say hello.</h1>

      <div className="mt-12 grid md:grid-cols-[1fr_1.2fr] gap-10">
        <div className="space-y-6">
          {[
            { Icon: MapPin, title: "Flagship", text: "14 Linking Road, Bandra West, Mumbai 400050" },
            { Icon: Mail, title: "Email", text: "studio@maison.fashion" },
            { Icon: Phone, title: "Phone", text: "+91 98200 10224" },
          ].map((i) => (
            <div key={i.title} className="rounded-3xl border border-border bg-card p-6 flex items-start gap-4">
              <div className="h-11 w-11 rounded-full bg-foreground text-background grid place-items-center"><i.Icon className="h-5 w-5" /></div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">{i.title}</p>
                <p className="mt-1 text-lg">{i.text}</p>
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); toast.success("Message sent. We'll be in touch."); (e.target as HTMLFormElement).reset(); }}
          className="rounded-3xl border border-border bg-card p-6 md:p-8 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input required placeholder="Name" className="rounded-full h-12 px-5" />
            <Input required type="email" placeholder="Email" className="rounded-full h-12 px-5" />
          </div>
          <Input placeholder="Subject" className="rounded-full h-12 px-5" />
          <Textarea required placeholder="How can we help?" rows={6} className="rounded-2xl px-5 py-4" />
          <Button type="submit" className="rounded-full bg-foreground text-background h-12 px-6 w-full sm:w-auto">Send message</Button>
        </form>
      </div>
    </section>
  );
}
