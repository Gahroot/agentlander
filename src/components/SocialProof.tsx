"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Star } from "lucide-react";

export default function SocialProof() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const testimonials = [
    {
      id: 1,
      name: "Marcus Chen",
      initials: "MC",
      text: "We were drowning in property listings - 2 hours every morning just reviewing matches. PRESTYJ built us a custom AI that does it in 15 minutes. Match accuracy went from 65% to 89%. ROI hit in 4 months.",
      hasImage: true,
    },
    {
      id: 2,
      name: "Dr. Sarah Williams",
      initials: "SW",
      title: "From 72 Hours to 4 Hours - This Changed Everything",
      text: "",
      hasImage: true,
    },
    {
      id: 3,
      name: "James Rodriguez",
      initials: "JR",
      text: "Every 'AI solution' we tried before wanted us to change how we work. PRESTYJ actually understood our workflows and built around them. No vendor lock-in, we own everything. That's rare.",
      hasImage: true,
    },
  ];

  return (
    <section className="w-full bg-[#121212] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 text-[#ececec]"
        >
          What our clients are saying:
        </motion.h2>

        {/* Video Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden shadow-xl">
            {!isVideoPlaying ? (
              <button
                onClick={() => setIsVideoPlaying(true)}
                className="absolute inset-0 flex items-center justify-center bg-gray-800 hover:bg-gray-700 transition-colors group"
                aria-label="Play testimonial video"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-20 h-20 sm:w-24 sm:h-24 bg-[#7058e3] rounded-full flex items-center justify-center transition-transform"
                >
                  <Play className="w-10 h-10 sm:w-12 sm:h-12 text-white ml-1" fill="currentColor" />
                </motion.div>
              </button>
            ) : (
              <iframe
                src="https://player.vimeo.com/video/TESTIMONIAL_VIDEO_ID_HERE?autoplay=1"
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="Testimonial Video"
              />
            )}
          </div>
        </div>

        {/* Testimonial Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
        >
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.id} variants={itemVariants}>
              <Card className="border-2 border-[#2a2a2a] bg-[#1e1e1e] hover:shadow-lg transition-shadow h-full">
                <CardContent className="p-6">
                  {/* Header with Avatar and Name */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7058e3] to-[#5ee5b3] flex items-center justify-center text-white font-semibold flex-shrink-0">
                      {testimonial.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-[#ececec]">
                          {testimonial.name}
                        </h3>
                        <Badge
                          variant="default"
                          className="bg-[#7058e3] hover:bg-[#5d4ac4] text-white text-xs"
                        >
                          NEW
                        </Badge>
                      </div>
                      {/* Star Rating */}
                      <div className="flex gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Review Title (for Pierre's card) */}
                  {testimonial.title && (
                    <h4 className="font-semibold text-[#ececec] mb-3 text-sm">
                      {testimonial.title}
                    </h4>
                  )}

                  {/* Testimonial Text */}
                  {testimonial.text && (
                    <p className="text-[#b0b0b0] text-sm leading-relaxed mb-4">
                      {testimonial.text}
                    </p>
                  )}

                  {/* Placeholder Image */}
                  {testimonial.hasImage && (
                    <div className="w-full h-40 bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg flex items-center justify-center text-[#b0b0b0] text-sm">
                      Image Placeholder
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Disclaimer */}
        <div className="max-w-5xl mx-auto">
          <p className="text-xs text-[#b0b0b0] text-center leading-relaxed">
            Individual experiences presented here may not be typical. Their
            background, education, effort, and market situations differ. The
            information shared here is for example purposes and not a guarantee
            of a rate of return or a specific result. Your results may vary.
          </p>
        </div>
      </div>
    </section>
  );
}
