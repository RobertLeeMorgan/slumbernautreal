"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function MailingListForm() {
  const formRef = useRef(null);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    const form = formRef.current;
    if (!form?.reportValidity()) return;

    const serviceId = process.env.NEXT_PUBLIC_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error("Signup is temporarily unavailable. Please try again later.");
      return;
    }

    setSubmitting(true);
    try {
      await emailjs.sendForm(serviceId, templateId, form, publicKey);
      setEmail("");
      toast.success("You are on the list. We'll be in touch when merch drops.");
    } catch {
      toast.error("Your signup could not be sent. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <form ref={formRef} onSubmit={handleSubmit} className="mt-6 max-w-lg">
        <label htmlFor="merch-email" className="sr-only">
          Email address
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="merch-email"
            name="user_email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Your email address"
            className="min-h-12 min-w-0 flex-1 rounded border border-border-strong bg-background/80 px-4 text-sm text-foreground placeholder:text-foreground-subtle"
          />
          <button
            type="submit"
            disabled={submitting}
            className="min-h-12 rounded bg-foreground px-5 text-sm font-semibold text-background transition-colors hover:bg-accent-secondary disabled:cursor-wait disabled:opacity-60"
          >
            {submitting ? "Joining..." : "Notify me"}
          </button>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-foreground-subtle">
          Your email will be used for Slumbernaut merch drop notifications.
        </p>
      </form>
      <ToastContainer position="bottom-center" theme="dark" newestOnTop />
    </>
  );
}
