import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: 'How quickly can we implement AI automation?',
    answer: 'Most implementations take 2-4 weeks depending on complexity. We offer rapid deployment options for standard use cases that can be up and running within days.'
  },
  {
    question: 'What kind of ROI can we expect?',
    answer: 'Our clients typically see ROI within 3 months, with average cost savings of 60-85%. The exact ROI depends on your current processes and automation scope.'
  },
  {
    question: 'Do you provide training for our team?',
    answer: 'Yes, we include comprehensive training as part of every implementation. This covers system usage, best practices, and ongoing maintenance procedures.'
  },
  {
    question: 'Is our data secure with AI automation?',
    answer: 'Absolutely. We implement enterprise-grade security measures including encryption, access controls, and compliance with industry standards like GDPR and SOC 2.'
  },
  {
    question: 'Can the system integrate with our existing tools?',
    answer: 'Yes, our AI solutions are designed to integrate seamlessly with popular business tools including CRM, ERP, and communication platforms through APIs.'
  },
  {
    question: 'What ongoing support do you provide?',
    answer: '24/7 technical support, regular system updates, performance monitoring, and dedicated account management to ensure optimal performance.'
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Get answers to common questions about AI automation implementation.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Contact Our Experts
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;