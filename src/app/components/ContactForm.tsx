"use client";

import { useState } from "react";
import Button from "./Button";
import ScrollReveal from "./ScrollReveal";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 rounded-3xl p-12 text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="font-heading text-2xl font-bold mb-3">
          Thank You!
        </h3>
        <p className="text-gray-600">
          We&apos;ve received your message and will get back to you within 24
          hours.
        </p>
      </div>
    );
  }

  return (
    <ScrollReveal>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-gray-100"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="John Smith"
              className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-cream focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="john@example.com"
              className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-cream focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="(555) 123-4567"
              className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-cream focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all"
            />
          </div>
          <div>
            <label
              htmlFor="service"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Service Interested In
            </label>
            <select
              id="service"
              name="service"
              className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-cream focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all"
            >
              <option value="">Select a service</option>
              <option value="lawn-care">Lawn Care & Maintenance</option>
              <option value="garden-design">Garden Design</option>
              <option value="irrigation">Irrigation Systems</option>
              <option value="tree-planting">Tree Planting & Care</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
        <div className="mb-8">
          <label
            htmlFor="message"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Tell us about your project..."
            className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-cream focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all resize-none"
          />
        </div>
        <Button type="submit" size="lg" className="w-full md:w-auto">
          Send Message
        </Button>
      </form>
    </ScrollReveal>
  );
}
