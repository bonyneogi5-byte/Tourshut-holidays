"use client";

import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  Calendar,
  Plane
} from "lucide-react";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "10-digit Indian phone number required"),
  numTravelers: z.number().min(1, "Minimum 1 traveler required"),
  travelType: z.enum(["domestic", "international"]),
  destination: z.string().optional(),
  travelStart: z.string().min(1, "Required"),
  travelEnd: z.string().min(1, "Required"),
  budget: z.string().optional(),
  requirements: z.string().max(500).optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      travelType: "domestic",
      numTravelers: 1,
    }
  });

  const onSubmit = async (data: FormData) => {
    try {
      // Using FormSubmit for an easy, no-backend email solution
      const response = await fetch('https://formsubmit.co/ajax/bonyneogi5@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `New Travel Enquiry from ${data.fullName}`,
          _template: "table",
          "Full Name": data.fullName,
          "Email Address": data.email,
          "Phone Number": data.phone,
          "Number of Travelers": data.numTravelers,
          "Travel Type": data.travelType,
          "Destination": data.destination || "Not specified",
          "Start Date": data.travelStart,
          "End Date": data.travelEnd,
          "Budget": data.budget || "Not specified",
          "Special Requirements": data.requirements || "None",
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send enquiry');
      }

      toast.success("Enquiry sent successfully! We'll contact you soon.", {
        style: {
          background: '#1a6b4a',
          color: '#fff',
          fontFamily: 'DM Sans, sans-serif'
        }
      });
      reset();
    } catch (error) {
      toast.error("Failed to send enquiry. Please try again later.", {
        style: {
          background: '#ef4444',
          color: '#fff',
          fontFamily: 'DM Sans, sans-serif'
        }
      });
    }
  };

  const contactInfo = [
    { label: "Phone", value: "+91 7044336277", icon: Phone },
    { label: "Email", value: "info@tourshut.in", icon: Mail },
    { label: "Location", value: "Kalyani, West Bengal, India", icon: MapPin },
    { label: "Office Hours", value: "Mon–Sat, 9AM – 7PM", icon: Clock },
  ];

  return (
    <div className="pt-20">
      <Toaster position="top-center" />
      
      {/* Hero */}
      <section className="bg-dark text-white py-24 relative overflow-hidden font-display">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop"
            alt="Contact Hero Background"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-primary/20 pattern-grid opacity-30" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display text-white"
          >
            Plan Your Journey With Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white text-xl md:text-2xl italic font-display underline decoration-secondary underline-offset-8"
          >
            Get in Touch
          </motion.p>
        </div>
      </section>

      <section className="section-padding py-20 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Info & Info Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="grid grid-cols-1 gap-4">
              {contactInfo.map((info, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl border border-light shadow-sm flex items-center gap-4">
                  <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-tour_text/40 mb-1">{info.label}</h4>
                    <p className="text-tour_text font-medium text-sm">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-dark p-8 rounded-3xl text-white space-y-6 relative overflow-hidden">
              <Plane className="absolute top-4 right-4 h-24 w-24 text-white/5 -rotate-12" />
              <h3 className="text-2xl font-display relative z-10 text-white">Why send an enquiry?</h3>
              <ul className="space-y-4 text-sm text-white/70 relative z-10">
                <li className="flex items-start gap-2">
                  <span className="text-secondary">✦</span> Customized packages for every budget.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary">✦</span> Expert travel advice from our team.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary">✦</span> Zero hidden costs & transparent pricing.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary">✦</span> Priority booking & travel assistance.
                </li>
              </ul>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-light">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark italic">Full Name *</label>
                  <input
                    {...register("fullName")}
                    className="w-full p-4 bg-light/50 border border-light rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all placeholder:italic"
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && <p className="text-red-500 text-xs italic mt-1">{errors.fullName.message}</p>}
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark italic">Email Address *</label>
                  <input
                    {...register("email")}
                    className="w-full p-4 bg-light/50 border border-light rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all placeholder:italic"
                    placeholder="e.g. hello@tourshut.in"
                  />
                  {errors.email && <p className="text-red-500 text-xs italic mt-1">{errors.email.message}</p>}
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark italic">Phone Number *</label>
                  <input
                    {...register("phone")}
                    className="w-full p-4 bg-light/50 border border-light rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all placeholder:italic"
                    placeholder="+91 or 10-digit number"
                  />
                  {errors.phone && <p className="text-red-500 text-xs italic mt-1">{errors.phone.message}</p>}
                </div>

                {/* Number of Travelers */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark italic">Number of Travelers *</label>
                  <input
                    type="number"
                    {...register("numTravelers", { valueAsNumber: true })}
                    className="w-full p-4 bg-light/50 border border-light rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all placeholder:italic"
                    placeholder="1"
                  />
                  {errors.numTravelers && <p className="text-red-500 text-xs italic mt-1">{errors.numTravelers.message}</p>}
                </div>

                {/* Travel Type */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark italic">Travel Type *</label>
                  <select
                    {...register("travelType")}
                    className="w-full p-4 bg-light/50 border border-light rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all placeholder:italic"
                  >
                    <option value="domestic">Domestic (India)</option>
                    <option value="international">International</option>
                  </select>
                </div>

                {/* Destination */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark italic uppercase">Destination</label>
                  <input
                    {...register("destination")}
                    className="w-full p-4 bg-light/50 border border-light rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all placeholder:italic"
                    placeholder="Preferred destination"
                  />
                </div>

                {/* Dates */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark italic flex items-center gap-2">
                    <Calendar className="h-4 w-4" /> Start Date *
                  </label>
                  <input
                    type="date"
                    {...register("travelStart")}
                    className="w-full p-4 bg-light/50 border border-light rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                  {errors.travelStart && <p className="text-red-500 text-xs italic mt-1">{errors.travelStart.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark italic flex items-center gap-2">
                    <Calendar className="h-4 w-4" /> End Date *
                  </label>
                  <input
                    type="date"
                    {...register("travelEnd")}
                    className="w-full p-4 bg-light/50 border border-light rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                  {errors.travelEnd && <p className="text-red-500 text-xs italic mt-1">{errors.travelEnd.message}</p>}
                </div>
              </div>

              {/* Special Requirements */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark italic">Special Requirements</label>
                <textarea
                  {...register("requirements")}
                  rows={4}
                  className="w-full p-4 bg-light/50 border border-light rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all placeholder:italic"
                  placeholder="Any specific requests, hotel preferences, or dietary requirements"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-5 rounded-2xl flex items-center justify-center gap-3 text-lg font-bold transition-all duration-300 ${
                  isSubmitting ? "bg-primary/50 text-white cursor-not-allowed" : "btn-primary shadow-xl hover:shadow-primary/20"
                }`}
              >
                {isSubmitting ? (
                  "Sending Enquiry..."
                ) : (
                  <>
                    Send My Enquiry <Send className="h-5 w-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full bg-light mt-12 overflow-hidden border-t border-light shadow-inner grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.471059213147!2d88.45798707509014!3d22.969699279210875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f895bc513c76d9%3A0xd12d1e0364b6d602!2sToursHut%20Holidays!5e0!3m2!1sen!2sin!4v1775317994437!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
        />
      </section>
    </div>
  );
}
