import { Intro } from '../site/shared.jsx';

const faqs = [
  [
    "What cleaning services do you offer?",
    "We clean homes, offices and end-of-tenancy properties, with regular or deep-clean options.",
  ],
  [
    "Do I need to provide cleaning supplies?",
    "We can bring the supplies. Let us know if you have preferred products or care instructions.",
  ],
  [
    "Can I book a one-time deep clean?",
    "Yes. Book a one-time deep clean whenever your space needs extra attention.",
  ],
  [
    "How do I receive a quote?",
    "Send your details through the quote form and we will follow up with an estimate.",
  ],
  [
    "Do you offer regular cleaning schedules?",
    "Weekly, fortnightly and monthly visits are available in selected areas.",
  ],
];
export default function FAQ() {
  return (
    <section className="page-section">
      <Intro
        eyebrow="A few helpful answers"
        title="Questions, answered"
        text="Have a question? Get in touch."
      />
      <div className="faq-list">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

