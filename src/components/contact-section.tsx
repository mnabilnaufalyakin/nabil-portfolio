"use client";

import * as React from "react";
import { SOCIAL_LINKS } from "@/lib/site";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { useForm, type Resolver } from "react-hook-form";
import { CheckCircle2, Briefcase, Code2, Copy, Mail, Send, X } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers";
import { dictionary } from "@/data/dictionary";
import { BlurFade } from "@/components/motion-primitives";

const contactResolver: Resolver<ContactFormValues> = async (values) => {
  const parsed = contactSchema.safeParse(values);
  if (parsed.success) {
    return { values: parsed.data, errors: {} };
  }

  const fieldErrors: Record<string, { type: string; message: string }> = {};
  for (const issue of parsed.error.issues) {
    const key = String(issue.path[0] ?? "root");
    if (!fieldErrors[key]) {
      fieldErrors[key] = {
        type: issue.code,
        message: issue.message,
      };
    }
  }

  return {
    values: {},
    errors: fieldErrors as never,
  };
};

const DIRECT_LINKS = [
  {
    label: "Email",
    value: "mnabilnaufalyakin@gmail.com",
    href: "mailto:mnabilnaufalyakin@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/mnabilnaufalyakin",
    href: SOCIAL_LINKS.github,
    icon: Code2,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "Muhammad Nabil Naufal Yakin",
    href: SOCIAL_LINKS.linkedin,
    icon: Briefcase,
    external: true,
  },
];

function CopyEmailButton({ email }: { email: string }) {
  const { locale } = useLanguage();
  const t = dictionary[locale].contact;
  const [status, setStatus] = React.useState<"idle" | "copied" | "failed">("idle");

  React.useEffect(() => {
    if (status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const copied = status === "copied";
  const Icon = copied ? CheckCircle2 : Copy;

  return (
    <>
      <Button
        type="button"
        variant="outline"
        aria-label={t.copyEmail}
        title={copied ? t.emailCopied : t.copyEmail}
        onClick={copyEmail}
        className="absolute right-2 top-1/2 -translate-y-1/2 size-11 min-h-11 min-w-11 p-0 touch-manipulation active:opacity-80"
      >
        <Icon aria-hidden="true" className={copied ? "text-emerald-400" : undefined} />
      </Button>
      <div role="status" aria-live="polite" className="text-sm text-muted-foreground">
        {copied && <span className="sr-only">{t.emailCopied}</span>}
        {status === "failed" && <p className="pt-2">{t.copyFailed}</p>}
      </div>
    </>
  );
}

export function ContactSection() {
  const { locale } = useLanguage();
  const t = dictionary[locale].contact;
  const [sentEmail, setSentEmail] = React.useState<string | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: contactResolver,
    defaultValues: {
      name: "",
      email: "",
      message: "",
      website: "",
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = form;

  const [failed, setFailed] = React.useState(false);

  const onSubmit = async (values: ContactFormValues) => {
    setFailed(false);
    setSentEmail(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        setFailed(true);
        return;
      }
      reset();
      setSentEmail(values.email);
    } catch {
      setFailed(true);
    }
  };

  return (
    <section
      id="contact" tabIndex={-1}
      aria-labelledby="contact-heading"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <BlurFade>
        <div className="mb-8 space-y-2">
          <h2
            id="contact-heading"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            {t.sectionTitle}
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {t.sectionSubtitle}
          </p>
        </div>
      </BlurFade>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <BlurFade delay={0.05} className="lg:col-span-7">
          <Card className="border-border/80 bg-card/90">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                {locale === "id" ? "Kirim Pesan" : "Send a Message"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleSubmit(onSubmit)}
                onChange={() => setSentEmail(null)}
                noValidate
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-foreground"
                  >
                    {t.nameLabel}
                  </label>
                  <Input
                    id="contact-name"
                    className="max-md:min-h-11"
                    type="text"
                    placeholder={t.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="text-xs font-medium text-destructive"
                    >
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-foreground"
                  >
                    {t.emailLabel}
                  </label>
                  <Input
                    id="contact-email"
                    className="max-md:min-h-11"
                    type="email"
                    placeholder={t.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="text-xs font-medium text-destructive"
                    >
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-foreground"
                  >
                    {t.messageLabel}
                  </label>
                  <Textarea
                    id="contact-message"
                    rows={4}
                    placeholder={t.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    {...register("message")}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="text-xs font-medium text-destructive"
                    >
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <input
                  type="text"
                  className="sr-only"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  inert
                  {...register("website")}
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full max-md:min-h-11 gap-2 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {t.submitLabel}
                </Button>

                {failed && (
                  <p role="alert" className="text-sm text-destructive">
                    {locale === "id"
                      ? "Pesan gagal dikirim. Coba lagi atau kirim email ke "
                      : "Could not send your message. Try again or email "}
                    <a href={DIRECT_LINKS[0].href} className="underline">
                      {DIRECT_LINKS[0].value}
                    </a>
                  </p>
                )}

                {sentEmail && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-2.5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs text-emerald-800 dark:text-emerald-200 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="font-medium">
                        {locale === "id" ? "Pesan berhasil dikirim" : "Message sent"}
                      </p>
                      <p className="leading-relaxed [overflow-wrap:anywhere]">
                        {locale === "id"
                          ? "Terima kasih telah menghubungi. Balasan akan dikirim ke "
                          : "Thank you for reaching out. I'll reply to "}
                        <span className="font-medium">{sentEmail}</span>
                        {locale === "id" ? " sesegera mungkin." : " as soon as possible."}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={locale === "id" ? "Tutup notifikasi" : "Dismiss notification"}
                      onClick={() => setSentEmail(null)}
                      className="-mt-2 -mr-2 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md text-emerald-200/80 hover:text-emerald-100"
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>
        </BlurFade>

        <BlurFade delay={0.12} className="lg:col-span-5">
          <Card className="h-full border-border/80 bg-card/90">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                {t.directLinksTitle}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {DIRECT_LINKS.map((item) => {
                const Icon = item.icon;
                const link = (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.external
                      ? locale === "id"
                        ? `Buka profil ${item.label} di tab baru`
                        : `Open ${item.label} profile in a new tab`
                      : undefined}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={`flex items-center gap-3 rounded-lg border border-border/70 bg-background/60 p-3 transition-colors hover:border-emerald-500/40 hover:bg-accent/40 ${item.external ? "" : "pr-14"}`}
                  >
                    <div className="flex h-9 w-9 select-none shrink-0 items-center justify-center rounded-md border border-emerald-500/20 bg-emerald-500/10 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-muted-foreground">
                        {item.label}
                      </p>
                      <p className={`font-mono text-xs font-medium text-foreground sm:text-sm ${
                        item.external ? "break-words" : "select-text [overflow-wrap:anywhere]"
                      }`}>
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
                if (item.external) return link;

                return (
                  <div key={item.label} className="relative">
                    {link}
                    <CopyEmailButton email={item.value} />
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </BlurFade>
      </div>
    </section>
  );
}