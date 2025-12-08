"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const [isMuted, setIsMuted] = useState(true);
  const [showOverlay, setShowOverlay] = useState(true);

  const handleUnmute = () => {
    setIsMuted(false);
    setShowOverlay(false);
  };

  return (
    <section className="relative bg-[#121212] text-white min-h-screen flex flex-col items-center justify-center px-4 py-12 md:py-20">
      <div className="max-w-6xl mx-auto w-full space-y-8">
        {/* Announcement Badge */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Badge
            variant="outline"
            className="border-white/20 bg-white/5 text-[#ececec] px-6 py-2 text-xs md:text-sm font-semibold tracking-wider backdrop-blur-sm"
          >
            CUSTOM AI DEVELOPMENT | BY PRESTYJ
          </Badge>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          className="text-center text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight text-[#ececec]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          IS OFF-THE-SHELF AI HOLDING YOUR BUSINESS BACK?
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-center text-lg md:text-xl lg:text-2xl text-[#b0b0b0] max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Get Custom AI Solutions Built for Your Exact Workflows - No Templates, No Compromises
        </motion.p>

        {/* Video Container */}
        <motion.div
          className="relative w-full max-w-5xl mx-auto aspect-video rounded-lg overflow-hidden shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <iframe
            src={`https://player.vimeo.com/video/VIDEO_ID_HERE?autoplay=1&muted=${
              isMuted ? "1" : "0"
            }&loop=0&background=0`}
            className="absolute inset-0 w-full h-full"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title="Workshop Video"
          />

          {/* Unmute Overlay */}
          {showOverlay && (
            <div
              onClick={handleUnmute}
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center cursor-pointer transition-opacity hover:bg-black/50 group"
            >
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-8 py-6 text-center space-y-3 group-hover:bg-white/15 transition-colors">
                <div className="flex items-center justify-center gap-3">
                  {isMuted ? (
                    <VolumeX className="w-6 h-6 md:w-8 md:h-8" />
                  ) : (
                    <Volume2 className="w-6 h-6 md:w-8 md:h-8" />
                  )}
                  <span className="text-base md:text-lg lg:text-xl font-semibold text-[#ececec]">
                    Your Video Is Playing
                  </span>
                </div>
                <p className="text-sm md:text-base text-[#b0b0b0]">
                  Click To Unmute
                </p>
              </div>
            </div>
          )}
        </motion.div>

        {/* Description */}
        <motion.p
          className="text-center text-base md:text-lg text-[#b0b0b0] max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          We build bespoke AI systems tailored to your specific workflows, data, and industry requirements. From legacy system integration to proprietary data advantages - in 8-16 weeks.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          className="flex justify-center pt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Button
              size="lg"
              className="bg-[#7058e3] hover:bg-[#5a47b8] text-[#ececec] font-bold text-base md:text-lg px-8 md:px-12 py-6 md:py-7 rounded-lg shadow-lg shadow-purple-500/25 transition-all hover:shadow-xl hover:shadow-purple-500/40"
              onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
            >
              GET A CUSTOM SOLUTION
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
