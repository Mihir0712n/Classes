"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useDemoData } from "@/components/common/DemoDataProvider";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(8, "Please enter a valid phone number")
    .max(20, "Phone number looks too long"),
  courseInterest: z.string().min(1, "Please select a course of interest"),
  message: z.string().min(10, "Please share at least 10 characters about your enquiry"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

function ContactFormContent() {
  const searchParams = useSearchParams();
  const { state, addEnquiry } = useDemoData();
  const [submitted, setSubmitted] = useState(false);

  const preselectedCourse = searchParams.get("course") || "";

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      courseInterest: preselectedCourse || state.courses[0]?.title || "",
      message: "",
    },
  });

  useEffect(() => {
    if (preselectedCourse) {
      setValue("courseInterest", preselectedCourse);
    }
  }, [preselectedCourse, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    await new Promise((r) => setTimeout(r, 350));
    addEnquiry({
      name: values.name,
      email: values.email,
      phone: values.phone,
      courseInterest: values.courseInterest,
      message: values.message,
      source: preselectedCourse ? "Course Enquiry" : "Contact Form",
    });
    setSubmitted(true);
    reset({
      name: "",
      email: "",
      phone: "",
      courseInterest: state.courses[0]?.title || "",
      message: "",
    });
  };

  const { website } = state;
  const whatsappUrl = `https://wa.me/${website.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${website.instituteName}, I would like to enquire about admissions and upcoming batches.`
  )}`;

  return (
    <PublicShell>
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="vc-container">
          <SectionHeading
            eyebrow="Get in Touch"
            title="Contact & Admissions Enquiry"
            description="Have a question about batches, fees, aptitude diagnostics, or scholarships? Send us an enquiry and our team will respond promptly."
          />
        </div>
      </section>

      <section className="py-14">
        <div className="vc-container grid gap-8 lg:grid-cols-12">
          {/* Left: Info & Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="vc-card space-y-5 p-6 sm:p-7">
              <h2 className="text-lg font-extrabold text-navy">Campus Information</h2>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-soft text-royal">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">
                    {website.addressLine1}
                    <br />
                    {website.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-soft text-royal">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    Phone
                  </p>
                  <a
                    href={`tel:${website.phone.replace(/\s+/g, "")}`}
                    className="mt-0.5 block text-sm font-semibold text-navy hover:text-royal"
                  >
                    {website.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-soft text-royal">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${website.email}`}
                    className="mt-0.5 block break-all text-sm font-semibold text-navy hover:text-royal"
                  >
                    {website.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-soft text-royal">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    Office Hours
                  </p>
                  <p className="mt-0.5 text-sm text-ink">{website.hours}</p>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
            </div>

            {/* Google Maps Placeholder / Embed */}
            <div className="vc-card overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
                <span className="text-xs font-bold text-navy">Campus Location Map</span>
                <a
                  href={website.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-royal hover:underline"
                >
                  Open Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <iframe
                title="VidyaCrest Academy Location Map"
                src={website.googleMapsEmbedUrl}
                loading="lazy"
                className="h-60 w-full border-0 bg-slate-100"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="vc-card p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-navy">Send an Enquiry</h2>
              <p className="mt-1 text-sm text-ink-muted">
                Submissions are stored in the demo local store and appear immediately in the Admin Dashboard under Enquiries.
              </p>

              {submitted && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-bold">Enquiry submitted successfully!</p>
                    <p className="mt-0.5 text-xs text-emerald-700">
                      Thank you for contacting {website.instituteName}. You can also view this enquiry inside the Admin Dashboard demo.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="vc-label">
                      Student Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="e.g. Aarav Kulkarni"
                      className="vc-input"
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-rose-600">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="vc-label">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="e.g. +91 98204 51230"
                      className="vc-input"
                      {...register("phone")}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-rose-600">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="vc-label">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="e.g. student@example.com"
                      className="vc-input"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-rose-600">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="courseInterest" className="vc-label">
                      Course of Interest *
                    </label>
                    <select
                      id="courseInterest"
                      className="vc-input"
                      {...register("courseInterest")}
                    >
                      {state.courses.map((course) => (
                        <option key={course.id} value={course.title}>
                          {course.title}
                        </option>
                      ))}
                      <option value="Free Aptitude Test Counseling">
                        Free Aptitude Test Counseling
                      </option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                    {errors.courseInterest && (
                      <p className="mt-1 text-xs font-medium text-rose-600">
                        {errors.courseInterest.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="vc-label">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Share your preferred batch timing, exam goal, or questions..."
                    className="vc-input resize-none"
                    {...register("message")}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="vc-btn-primary w-full py-3.5 sm:w-auto sm:px-8"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <PublicShell>
          <div className="vc-container py-20 text-center text-sm text-ink-muted">
            Loading contact form...
          </div>
        </PublicShell>
      }
    >
      <ContactFormContent />
    </Suspense>
  );
}
