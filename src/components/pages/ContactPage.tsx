"use client";

import { useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";


export default function ContactPage() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [courseInterested, setCourseInterested] = useState("");
  const [yearOfStudy, setYearOfStudy] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      mobile: formData.get("mobile"),
      courseInterested: courseInterested,
      message: formData.get("message"),
      college: formData.get("college") || null,
      yearOfStudy: yearOfStudy || null,
    };

    try {
      const response = await fetch("http://localhost:8080/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit enquiry");
      }

      toast({
        title: "Enquiry submitted",
        description: "We'll get back to you within 24 hours.",
      });
      
      (e.target as HTMLFormElement).reset();
      setCourseInterested("");
      setYearOfStudy("");
    } catch (err) {
      console.error("Error submitting enquiry:", err);
      toast({
        title: "Error",
        description: "Something went wrong. Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="section-padding !pt-24">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-highlight/20 text-highlight text-xs font-semibold uppercase tracking-wider mb-6">
                Get in Touch
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Ready to <span className="text-highlight">Start</span>
                <br />
                <span className="text-highlight">Your Journey?</span>
              </h1>
              <p className="text-muted-foreground leading-relaxed mb-10 max-w-md">
                Fill the form or reach us directly on WhatsApp. Our team will get
                back to you within 24 hours with course details, batch schedules,
                and fee structure.
              </p>

              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-highlight" />
                  <span className="text-sm text-muted-foreground">Tamil Nadu, India</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-highlight" />
                  <span className="text-sm text-muted-foreground">+91 93607 73040</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-highlight" />
                  <span className="text-sm text-muted-foreground">zendevsoftware@gmail.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-highlight" />
                  <span className="text-sm text-muted-foreground">Mon–Sat, 9 AM – 7 PM</span>
                </li>
              </ul>

              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="highlight" size="lg" className="gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </Button>
              </a>
            </div>

            <div className="border border-border rounded-xl p-6 md:p-8 bg-card">
              <h2 className="text-2xl font-bold mb-6">📋 Enquiry Form</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground">Full Name</Label>
                    <Input name="fullName" required placeholder="Your full name" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground">Mobile Number</Label>
                    <Input name="mobile" type="tel" required placeholder="+91 00000 00000" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground">Email Address</Label>
                  <Input name="email" type="email" required placeholder="you@example.com" />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground">College Name</Label>
                  <Input name="college" placeholder="Your college / university" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground">Course Interested In</Label>
                    <Select value={courseInterested} onValueChange={setCourseInterested}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a course" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Front End Development">Front End Development</SelectItem>
                        <SelectItem value="Back End Development">Back End Development</SelectItem>
                        <SelectItem value="Full Stack Development">Full Stack Development</SelectItem>
                        <SelectItem value="Mobile App Development">Mobile App Development</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground">Year of Study</Label>
                    <Select value={yearOfStudy} onValueChange={setYearOfStudy}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1st Year">1st Year</SelectItem>
                        <SelectItem value="2nd Year">2nd Year</SelectItem>
                        <SelectItem value="3rd Year">3rd Year</SelectItem>
                        <SelectItem value="4th Year">4th Year</SelectItem>
                        <SelectItem value="Graduated">Graduated</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground">Message (Optional)</Label>
                  <Textarea name="message" rows={4} placeholder="Any specific questions or requirements..." />
                </div>

                <Button type="submit" variant="highlight" size="lg" className="w-full gap-2" disabled={submitting}>
                  <Send className="h-4 w-4" />
                  {submitting ? "Submitting..." : "Submit Enquiry"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
