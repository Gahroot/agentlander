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
import { motion } from "framer-motion";

const formSchema = z.object({
  phoneNumber: z.string().min(1, "Phone number is required"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
});

type FormData = z.infer<typeof formSchema>;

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

      const result = await response.json();
      if (response.ok) {
        setShowCalendar(true);
      } else {
        console.error("Failed to submit form:", result);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="booking" className="py-16 bg-[#121212]">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Booking Form Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#ececec]">
              PRESTYJ Discovery Call
            </h2>
            <p className="text-lg text-[#b0b0b0]">
              Let&apos;s discuss your specific use case and see if an AI agent is the right fit. Book a call below - no pressure, no sales pitch.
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
                calLink="nolan-grout-nolan-grout-real-estate-y2trgn/30min"
                style={{ width: "100%", height: "100%", overflow: "scroll" }}
              />
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
