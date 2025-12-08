"use client";
import { useState } from "react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"

export default function FAQ() {
  const [openItems, setOpenItems] = useState<string[]>([])

  const toggleItem = (id: string) => {
    setOpenItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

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

        <div className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Collapsible
                open={openItems.includes(faq.id)}
                onOpenChange={() => toggleItem(faq.id)}
              >
                <CollapsibleTrigger className="flex w-full items-center justify-between bg-[#1e1e1e] text-[#ececec] px-6 py-5 rounded-lg hover:bg-[#252525] transition-colors border border-[#2a2a2a] data-[state=open]:rounded-b-none data-[state=open]:border-b-0">
                  <span className="text-left font-semibold text-lg">{faq.question}</span>
                  <ChevronDown className={`h-5 w-5 text-[#888] transition-transform duration-200 ${openItems.includes(faq.id) ? 'rotate-180' : ''}`} />
                </CollapsibleTrigger>
                <CollapsibleContent className="bg-[#1a1a1a] px-6 py-5 rounded-b-lg border border-t-0 border-[#2a2a2a]">
                  <p className="whitespace-pre-line text-[#a0a0a0] leading-relaxed">
                    {faq.answer}
                  </p>
                </CollapsibleContent>
              </Collapsible>
            </motion.div>
          ))}
        </div>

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
