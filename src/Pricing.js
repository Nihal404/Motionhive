import React from "react";
import { motion } from "framer-motion";
import JellyfishBackground from "./JellyfishBackground";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Pricing() {
  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden relative">
      <JellyfishBackground />

      <div className="relative z-10">
      {/* HEADER */}
      <header className="flex justify-between items-center px-6 md:px-20 py-6">
        <h1 className="text-lg font-bold text-red-500">MotionHive</h1>
        <a href="/" className="text-sm hover:text-red-400 transition-colors">← Back to Home</a>
      </header>

      {/* PRICING HERO */}
      <section className="px-6 md:px-20 py-20 text-center">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Pricing <span className="text-red-500">Plans</span>
        </motion.h1>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-gray-400 text-lg max-w-2xl mx-auto"
        >
          Choose the perfect plan for your video editing needs. All plans include high-quality edits and fast turnaround times.
        </motion.p>
      </section>

      {/* PRICING CARDS */}
      <section className="px-6 md:px-20 pb-20">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* BASIC PLAN */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 hover:border-red-500 transition-colors"
          >
            <h3 className="text-2xl font-bold mb-4">Basic</h3>
            <div className="text-4xl font-bold text-red-500 mb-6">$299<span className="text-lg text-gray-400">/project</span></div>
            <ul className="space-y-3 text-gray-300 mb-8">
              <li>✓ Up to 30 seconds</li>
              <li>✓ Basic color grading</li>
              <li>✓ 2 revisions</li>
              <li>✓ 3-5 day delivery</li>
              <li>✓ Social media formats</li>
            </ul>
            <button className="w-full bg-red-600 py-3 rounded-full hover:bg-red-700 transition-colors">
              Get Started
            </button>
          </motion.div>

          {/* PRO PLAN */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="bg-zinc-900 p-8 rounded-2xl border-2 border-red-500 relative"
          >
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-red-500 text-black px-4 py-1 rounded-full text-sm font-bold">
              MOST POPULAR
            </div>
            <h3 className="text-2xl font-bold mb-4">Professional</h3>
            <div className="text-4xl font-bold text-red-500 mb-6">$599<span className="text-lg text-gray-400">/project</span></div>
            <ul className="space-y-3 text-gray-300 mb-8">
              <li>✓ Up to 60 seconds</li>
              <li>✓ Advanced color grading</li>
              <li>✓ 5 revisions</li>
              <li>✓ 2-3 day delivery</li>
              <li>✓ All formats included</li>
              <li>✓ Sound design</li>
            </ul>
            <button className="w-full bg-red-600 py-3 rounded-full hover:bg-red-700 transition-colors">
              Get Started
            </button>
          </motion.div>

          {/* ENTERPRISE PLAN */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 hover:border-red-500 transition-colors"
          >
            <h3 className="text-2xl font-bold mb-4">Enterprise</h3>
            <div className="text-4xl font-bold text-red-500 mb-6">$999<span className="text-lg text-gray-400">/project</span></div>
            <ul className="space-y-3 text-gray-300 mb-8">
              <li>✓ Unlimited length</li>
              <li>✓ Premium color grading</li>
              <li>✓ Unlimited revisions</li>
              <li>✓ 24-48 hour delivery</li>
              <li>✓ All formats included</li>
              <li>✓ Sound design & mixing</li>
              <li>✓ Motion graphics</li>
            </ul>
            <button className="w-full bg-red-600 py-3 rounded-full hover:bg-red-700 transition-colors">
              Get Started
            </button>
          </motion.div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="px-6 md:px-20 py-20 bg-zinc-900">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="text-3xl font-bold text-center mb-12"
          >
            Frequently Asked <span className="text-red-500">Questions</span>
          </motion.h2>

          <div className="space-y-6">
            {[
              {
                question: "How long does editing take?",
                answer: "Basic edits take 3-5 days, Professional 2-3 days, and Enterprise 24-48 hours."
              },
              {
                question: "Do you provide revisions?",
                answer: "Yes! Basic includes 2 revisions, Professional includes 5, and Enterprise includes unlimited revisions."
              },
              {
                question: "What formats do you deliver in?",
                answer: "We deliver in all major formats including MP4, MOV, and social media optimized versions."
              },
              {
                question: "Can I request custom work?",
                answer: "Absolutely! Contact us for custom projects and we'll provide a tailored quote."
              }
            ].map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                className="bg-zinc-800 p-6 rounded-xl border border-zinc-700"
              >
                <h3 className="text-lg font-bold mb-2">{faq.question}</h3>
                <p className="text-gray-400">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-6 md:px-20 py-20 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-gray-400 mb-8">
            Let's discuss your project and create something amazing together.
          </p>
          <button className="bg-red-600 px-8 py-4 rounded-full text-lg hover:bg-red-700 transition-colors">
            Start Your Project
          </button>
        </motion.div>
      </section>

      </div>
    </div>
  );
}