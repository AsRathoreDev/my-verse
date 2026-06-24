import type { Metadata } from "next";
import { MailIcon, MessageCircleIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Having trouble? Get in touch with the MyVerse team.",
};

export default function ContactPage() {
  return (
    <section className="py-20 bg-muted/20 min-h-[calc(100vh-4rem)]">
      <div className="wrapper max-w-2xl mx-auto">

        <div className="flex items-center gap-3 mb-2">
          <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <MessageCircleIcon className="size-5 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Contact Us</h1>
        </div>
        <p className="text-muted-foreground mb-10">
          Having trouble or need help? We are here for you.
        </p>

        <div className="bg-background rounded-xl border p-6 space-y-6">

          <div className="flex items-start gap-4">
            <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <MailIcon className="size-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold mb-1">Email Us</h2>
              <p className="text-sm text-muted-foreground mb-2">
                For any issues, feedback, or questions — drop us a mail.
              </p>
              
              <a
                href="mailto:adityakumar1142007@gmail.com"
                className="text-sm text-primary hover:underline"
              >
                adityakumar1142007@gmail.com
              </a>
            </div>
          </div>

          <div className="h-px bg-border" />

          <div>
            <h2 className="font-semibold mb-2">Common Issues</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">→</span>
                <span>
                  <strong className="text-foreground">Cant sign in?</strong>{" "}
                  Try clearing your browser cache or using a different browser.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">→</span>
                <span>
                  <strong className="text-foreground">Verse not showing?</strong>{" "}
                  It may take a few seconds to appear. Try refreshing the page.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">→</span>
                <span>
                  <strong className="text-foreground">Want to delete your account?</strong>{" "}
                  Email us and we willtake care of it within 24 hours.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">→</span>
                <span>
                  <strong className="text-foreground">Found a bug?</strong>{" "}
                  We will love to know. Send us the details and we will fix it ASAP.
                </span>
              </li>
            </ul>
          </div>

          <div className="h-px bg-border" />

          <p className="text-xs text-muted-foreground">
            We typically respond within 24–48 hours. MyVerse is built and
            maintained by a small team — we appreciate your patience. 🌸
          </p>

        </div>
      </div>
    </section>
  );
}