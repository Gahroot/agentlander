"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function Features() {
  return (
    <section className="relative bg-[#1e1e1e] text-white py-16 md:py-24">
      {/* Wavy/Torn Paper Edge SVG Divider at Top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[60px] md:h-[80px]"
        >
          <path
            d="M0,0 L0,40 Q30,65 60,40 T120,40 Q150,20 180,40 T240,40 Q270,55 300,40 T360,40 Q390,25 420,40 T480,40 Q510,60 540,40 T600,40 Q630,30 660,40 T720,40 Q750,50 780,40 T840,40 Q870,35 900,40 T960,40 Q990,55 1020,40 T1080,40 Q1110,25 1140,40 T1200,40 L1200,0 Z"
            fill="#121212"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-12 md:mt-16">
        {/* Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-[#ececec]">
            What you get with{" "}
            <span className="underline decoration-2 underline-offset-4">
              custom development
            </span>
            :
          </h2>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Feature 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <Card className="bg-[#121212]/50 border-[#7058e3]/20 backdrop-blur-sm transition-all h-full">
              <CardContent className="pt-6">
                <div className="mb-6">
                  {/* Placeholder Image */}
                  <div className="w-full h-48 bg-gradient-to-br from-[#7058e3]/20 to-[#5ee5b3]/20 rounded-lg flex items-center justify-center border border-[#7058e3]/20">
                    <span className="text-white/40 text-sm">Image</span>
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 text-[#ececec]">
                  #1: Workflow-First Design
                </h3>
                <p className="text-[#b0b0b0] text-base leading-relaxed">
                  We adapt to YOUR processes - not the other way around. Your team keeps working how they work best. We build AI that fits into existing workflows seamlessly.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Feature 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <Card className="bg-[#121212]/50 border-[#7058e3]/20 backdrop-blur-sm transition-all h-full">
              <CardContent className="pt-6">
                <div className="mb-6">
                  {/* Placeholder Image */}
                  <div className="w-full h-48 bg-gradient-to-br from-[#7058e3]/20 to-[#f28d4d]/20 rounded-lg flex items-center justify-center border border-[#7058e3]/20">
                    <span className="text-white/40 text-sm">Image</span>
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 text-[#ececec]">
                  #2: Full Data & Code Ownership
                </h3>
                <p className="text-[#b0b0b0] text-base leading-relaxed">
                  No vendor lock-in. Ever. You own the code, the models, and the infrastructure. Your proprietary data stays yours, creating competitive advantage that compounds over time.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Feature 3 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
          >
            <Card className="bg-[#121212]/50 border-[#7058e3]/20 backdrop-blur-sm transition-all h-full">
              <CardContent className="pt-6">
                <div className="mb-6">
                  {/* Placeholder Image */}
                  <div className="w-full h-48 bg-gradient-to-br from-[#5ee5b3]/20 to-[#7058e3]/20 rounded-lg flex items-center justify-center border border-[#7058e3]/20">
                    <span className="text-white/40 text-sm">Image</span>
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 text-[#ececec]">
                  #3: 8-16 Week Delivery
                </h3>
                <p className="text-[#b0b0b0] text-base leading-relaxed">
                  From discovery to production in weeks, not years. Weekly demos, iterative training, and a fixed-price proposal before we write a single line of code.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button
            size="lg"
            className="bg-[#7058e3] hover:bg-[#5a47b8] text-white font-bold text-lg px-8 py-6 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
          >
            GET A CUSTOM SOLUTION
          </Button>
        </div>
      </div>
    </section>
  );
}
