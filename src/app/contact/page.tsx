"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Map as MapCN,
  MapMarker,
  MarkerContent,
  MarkerPopup,
  MarkerTooltip,
} from "@/components/ui/map"
import { Textarea } from "@/components/ui/textarea"
import { Building2, Mail, MapPin, Phone } from "lucide-react"

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email"),
  subject: z.string().optional(),
  message: z.string().min(1, "Message is required"),
})

type ContactForm = z.infer<typeof contactSchema>

const ContactPage = () => {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle")

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  })

  const handleSubmit = async (data: ContactForm) => {
    setStatus("loading")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (res.status === 429) {
        setStatus("error")
        return
      }
      if (!res.ok) throw new Error("Failed to send")
      setStatus("success")
      form.reset()
    } catch {
      setStatus("error")
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hello@weirdsoft.co.uk",
      href: "mailto:hello@weirdsoft.co.uk",
    },
    {
      icon: MapPin,
      label: "Office",
      value: "2 Frederick St, London WC1X 0ND",
      href: "https://maps.google.com/?q=2+Frederick+St+London+WC1X+0ND",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+880 17186-78146",
      href: "tel:+8801718678146",
    },
  ]

  return (
    <div>
      <div className="border-b">
        <div className="max-w-6xl mx-auto px-5 xl:px-0 py-20">
          <p
            className="flex items-center gap-2 text-muted-foreground"
            aria-hidden="true"
          >
            <span className="inline-block w-4 h-px bg-muted-foreground" />
            Get in touch
          </p>
          <h1 className="text-3xl md:text-6xl font-extrabold uppercase text-white mt-2">
            Contact Us
          </h1>
          <p className="max-w-[50ch] text-muted-foreground mt-5 font-light">
            Have a project in mind or just want to say hello? Drop us a message
            and we&apos;ll get back within 24 hours.
          </p>
        </div>
      </div>

      <div className="border-b">
        <div className="max-w-6xl mx-auto px-5 xl:px-0 py-20 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="space-y-6">
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block border border-muted p-5 hover:border-white transition-colors group"
              >
                <item.icon className="size-5 text-muted-foreground group-hover:text-white transition-colors" />
                <p className="text-xs text-muted-foreground uppercase tracking-widest mt-3">
                  {item.label}
                </p>
                <p className="text-white text-sm mt-1">{item.value}</p>
              </a>
            ))}
          </div>

          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="lg:col-span-2 border border-muted p-8"
          >
            <FieldGroup>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Controller
                  control={form.control}
                  name="name"
                  render={({ field, fieldState }) => (
                    <Field>
                      <FieldLabel>Name</FieldLabel>
                      <FieldContent>
                        <Input className="h-12 text-sm" {...field} />
                        <FieldError errors={[fieldState.error]} />
                      </FieldContent>
                    </Field>
                  )}
                />
                <Controller
                  control={form.control}
                  name="email"
                  render={({ field, fieldState }) => (
                    <Field>
                      <FieldLabel>Email</FieldLabel>
                      <FieldContent>
                        <Input
                          type="email"
                          className="h-12 text-sm"
                          {...field}
                        />
                        <FieldError errors={[fieldState.error]} />
                      </FieldContent>
                    </Field>
                  )}
                />
              </div>

              <Controller
                control={form.control}
                name="subject"
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Subject</FieldLabel>
                    <FieldContent>
                      <Input className="h-12 text-sm" {...field} />
                      <FieldError errors={[fieldState.error]} />
                    </FieldContent>
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="message"
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Message</FieldLabel>
                    <FieldContent>
                      <Textarea
                        rows={6}
                        className="min-h-32 text-sm"
                        {...field}
                      />
                      <FieldError errors={[fieldState.error]} />
                    </FieldContent>
                  </Field>
                )}
              />
            </FieldGroup>

            <Button
              type="submit"
              variant="outline"
              disabled={status === "loading"}
              className="uppercase tracking-widest border-white! hover:bg-white! hover:text-black! px-8 mt-6"
            >
              {status === "loading" ? "Sending..." : "Send Message"}
            </Button>
            {status === "success" && (
              <p className="text-sm text-green-400 mt-4">
                Message sent! We&apos;ll get back to you within 24 hours.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-400 mt-4">
                Something went wrong. Please try again or email us directly.
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="border-b">
        <div className="max-w-6xl mx-auto px-5 xl:px-0 py-20">
          <p
            className="flex items-center gap-2 text-muted-foreground"
            aria-hidden="true"
          >
            <span className="inline-block w-4 h-px bg-muted-foreground" />
            Find us
          </p>
          <h4 className="text-3xl md:text-5xl font-extrabold uppercase text-white mt-2">
            Our Location
          </h4>
          <Card className="aspect-video p-0 overflow-hidden mt-5 border-muted">
            <MapCN center={[-0.1159504, 51.528467]} zoom={11}>
              <MapMarker latitude={51.528467} longitude={-0.1159504}>
                <MarkerContent>
                  <Building2 className="text-indigo-400" />
                </MarkerContent>
                <MarkerTooltip>Weirdsoft LTD</MarkerTooltip>
                <MarkerPopup>
                  <div className="space-y-1">
                    <p className="text-foreground font-medium">Weirdsoft LTD</p>
                    <p className="text-muted-foreground text-xs">
                      2 Frederick St, London WC1X 0ND, United Kingdom
                    </p>
                  </div>
                </MarkerPopup>
              </MapMarker>
            </MapCN>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
