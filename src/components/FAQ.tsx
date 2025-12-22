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
      question: "How does the AI respond to leads?",
      answer: "When a new lead comes in (web form, Facebook, Zillow, etc.), our AI instantly texts them within 60 seconds - even at 2am.\n\nThe AI has natural conversations via SMS, asks qualifying questions based on your criteria, and books qualified prospects directly into your calendar.\n\nIt works 24/7 and never misses a lead."
    },
    {
      id: "item-2",
      question: "What questions does the AI ask to qualify leads?",
      answer: "We customize the qualification questions to your specific business needs during setup.\n\nCommon qualifying criteria:\n- Timeline (ready now, 3-6 months, just browsing)\n- Budget range\n- Specific needs/requirements\n- Contact preferences\n- Decision-maker status\n\nThe AI only books appointments with leads that meet YOUR qualification criteria - so you only talk to people ready to buy/sell."
    },
    {
      id: "item-3",
      question: "Does this work with my existing CRM and calendar?",
      answer: "Yes. The AI integrates with popular platforms:\n\n✓ CRMs: Follow Up Boss, KVCore, Salesforce, HubSpot, and most others\n✓ Calendars: Google Calendar, Outlook, Calendly\n✓ Lead Sources: Your website, Facebook Lead Ads, Zillow, Realtor.com, etc.\n\nAll conversations and data are automatically logged to your CRM in real-time."
    },
    {
      id: "item-4",
      question: "How long does it take to set up?",
      answer: "Initial setup: 1-2 weeks\n\nWeek 1: We configure your qualification questions, connect your CRM/calendar, and set up lead sources.\n\nWeek 2: Testing and training. You review sample conversations, we refine the AI's responses, and go live.\n\nOnce live, the AI starts responding to leads immediately, 24/7."
    },
    {
      id: "item-5",
      question: "What if the AI doesn't know how to answer something?",
      answer: "The AI is trained on common questions in your industry, but if it encounters something unusual:\n\n1. It will politely acknowledge the question\n2. Let the lead know you'll personally follow up\n3. Immediately notify you via text/email\n4. Still attempt to book an appointment if the lead is qualified\n\nWe continuously improve the AI based on real conversations, so it gets smarter over time."
    },
    {
      id: "item-6",
      question: "How much does this cost?",
      answer: "Setup: $2,500 one-time (CRM integration, AI training, 2-week implementation)\n\nMonthly: $497/month\n- Unlimited lead responses\n- 24/7 automated follow-up\n- CRM integration & syncing\n- Calendar booking management\n- Ongoing AI improvements\n\nNo long-term contracts. Cancel anytime."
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
            Book Demo Call Now
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
