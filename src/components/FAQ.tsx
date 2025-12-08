"use client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function FAQ() {
  const faqs = [
    {
      id: "item-1",
      question: "What does the development process look like?",
      answer: "It's not a black box. You see everything.\nWeek 1-2: Discovery & scoping. We document requirements, design architecture, and give you a fixed-price proposal.\nWeeks 3-14: Development. Weekly demos so you see progress. Iterative model training. System integration.\nWeeks 15-16: Testing & deployment. UAT, team training, production launch.\nAfter that: Monthly performance reviews, model retraining as needed, priority support."
    },
    {
      id: "item-2",
      question: "What do I actually own at the end?",
      answer: "Everything.\nThe code. The models. The infrastructure. Full documentation.\nNo vendor lock-in. No recurring licensing fees for what we built.\nYour proprietary data stays yours - and the AI trained on it becomes your competitive advantage that compounds over time."
    },
    {
      id: "item-3",
      question: "Is this right for my situation?",
      answer: "Custom development makes sense when:\n- You have specialized industry workflows that generic AI can't handle\n- You need to integrate with legacy systems without ripping them out\n- You have proprietary data that could become a competitive advantage\n- You have compliance requirements (HIPAA, on-premise, etc.)\nIf off-the-shelf AI is working fine for you, you probably don't need us.\nIf you've tried 3 tools and none of them fit - let's talk."
    },
    {
      id: "item-4",
      question: "How much does this cost?",
      answer: "Three tiers:\n\nFocused Automation: $25K-$50K\nSingle use case, 8-10 weeks.\n\nMulti-Workflow Solution: $50K-$150K (most common)\n2-3 connected workflows, 12-16 weeks.\n\nEnterprise Platform: $150K+\nDepartment-wide transformation, 16+ weeks.\n\nYou get a fixed-price proposal before we start. No surprises."
    }
  ]

  return (
    <section className="w-full py-16 px-4 bg-[#121212]">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-12 text-[#ececec]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Common Questions
        </motion.h2>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <AccordionItem value={faq.id} className="border-none">
                <AccordionTrigger className="bg-[#7058e3] text-white px-6 py-4 rounded-lg hover:bg-[#5a47b8] transition-colors [&[data-state=open]]:rounded-b-none">
                  <span className="text-left font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="bg-[#1e1e1e] px-6 py-4 rounded-b-lg border border-t-0 border-[#2a2a2a]">
                  <p className="whitespace-pre-line text-[#b0b0b0] leading-relaxed">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Button
            size="lg"
            className="bg-[#7058e3] hover:bg-[#5a47b8] text-white font-bold px-8 py-6 text-lg rounded-lg"
            onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
          >
            GET A CUSTOM SOLUTION
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
