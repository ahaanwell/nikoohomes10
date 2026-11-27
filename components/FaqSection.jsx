import { HOME_FAQS } from "@/lib/homeFaq";

export default function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full bg-white py-14 px-4 border-t border-gray-100"
    >
      <div className="max-w-4xl mx-auto">
        <h2
          id="faq-heading"
          className="text-2xl font-semibold text-gray-900 text-center mb-3"
        >
          Nikoo Homes 10: Frequently Asked Questions
        </h2>
        <div className="w-full h-px bg-gray-200 mb-6" />
        <dl className="space-y-6 text-gray-800">
          {HOME_FAQS.map(([question, answer]) => (
            <div key={question} className="space-y-2">
              <dt className="text-lg font-bold">{question}</dt>
              <dd className="text-base leading-relaxed">{answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
