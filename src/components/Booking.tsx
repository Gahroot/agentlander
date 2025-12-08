"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const formSchema = z.object({
  phoneNumber: z.string().min(1, "Phone number is required"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
});

type FormData = z.infer<typeof formSchema>;

const testimonials = [
  {
    name: "Commercial Real Estate Firm",
    title: "Property Listing Review: 2 Hours → 15 Minutes",
    text: "Match accuracy improved from 65% to 89%. $120K/year savings. ROI achieved within 4 months of deployment.",
    rating: 5,
  },
  {
    name: "Healthcare Provider Network",
    title: "Pre-Authorization: 72 Hours → 4 Hours",
    text: "70% of routine requests now auto-approved. Patient satisfaction up 31%. Processing time reduced by 94%.",
    rating: 5,
  },
  {
    name: "Legal Services Firm",
    title: "Document Analysis Built for Our Exact Needs",
    text: "Generic AI couldn't handle our firm-specific requirements. PRESTYJ built a custom solution that actually understands our workflows. Game changer.",
    rating: 5,
  },
];

export default function Booking() {
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    (async function () {
      const cal = await getCalApi();
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setShowCalendar(true);
      } else {
        console.error("Failed to submit form");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 bg-[#121212]">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="shadow-lg bg-[#1e1e1e] border-[#2a2a2a]">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-[#5ee5b3] text-[#5ee5b3]"
                      />
                    ))}
                  </div>
                  {testimonial.title && (
                    <h3 className="font-semibold text-lg mb-2 text-[#ececec]">
                      {testimonial.title}
                    </h3>
                  )}
                  <p className="text-[#b0b0b0] mb-4">{testimonial.text}</p>
                  <p className="font-semibold text-[#ececec]">{testimonial.name}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Booking Form Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#ececec]">
              PRESTYJ Discovery Call
            </h2>
            <p className="text-lg text-[#b0b0b0]">
              Let's discuss your specific workflows and see if custom AI is the right fit. Book a call below - no pressure, no sales pitch.
            </p>
          </div>

          {!showCalendar ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="shadow-lg bg-[#1e1e1e] border-[#2a2a2a]">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                      <Label htmlFor="phoneNumber" className="text-base mb-2 block text-[#ececec]">
                        Phone Number *
                      </Label>
                      <PhoneInput
                        international
                        defaultCountry="US"
                        value={phoneNumber}
                        onChange={(value) => {
                          setPhoneNumber(value || "");
                          setValue("phoneNumber", value || "");
                        }}
                        className="w-full [&_.PhoneInputInput]:bg-[#1e1e1e] [&_.PhoneInputInput]:border-[#2a2a2a] [&_.PhoneInputInput]:text-[#ececec]"
                      />
                      {errors.phoneNumber && (
                        <p className="text-[#f24d4d] text-sm mt-1">
                          {errors.phoneNumber.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="firstName" className="text-base mb-2 block text-[#ececec]">
                        First Name *
                      </Label>
                      <Input
                        id="firstName"
                        {...register("firstName")}
                        className="w-full bg-[#1e1e1e] border-[#2a2a2a] text-[#ececec]"
                        placeholder="Enter your first name"
                      />
                      {errors.firstName && (
                        <p className="text-[#f24d4d] text-sm mt-1">
                          {errors.firstName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="lastName" className="text-base mb-2 block text-[#ececec]">
                        Last Name *
                      </Label>
                      <Input
                        id="lastName"
                        {...register("lastName")}
                        className="w-full bg-[#1e1e1e] border-[#2a2a2a] text-[#ececec]"
                        placeholder="Enter your last name"
                      />
                      {errors.lastName && (
                        <p className="text-[#f24d4d] text-sm mt-1">
                          {errors.lastName.message}
                        </p>
                      )}
                    </div>

                    <div className="text-sm text-[#b0b0b0]">
                      By entering your information, you consent to your data being saved in accordance with our Terms & Privacy Policy and to receive communications from PRESTYJ.
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#7058e3] hover:bg-[#5a47b8] text-white text-lg py-6"
                      >
                        {isSubmitting ? "Submitting..." : "Continue →"}
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <div className="mt-8">
              <Cal
                calLink="https://cal.com/nolan-grout-nolan-grout-real-estate-y2trgn/30min"
                style={{ width: "100%", height: "100%", overflow: "scroll" }}
              />
            </div>
          )}
        </div>

        {/* Cal.com embed placeholder - always visible */}
        {showCalendar && (
          <div className="mt-12 max-w-4xl mx-auto min-h-[600px]">
            <Cal
              calLink="https://cal.com/nolan-grout-nolan-grout-real-estate-y2trgn/30min"
              style={{ width: "100%", height: "600px", overflow: "scroll" }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
