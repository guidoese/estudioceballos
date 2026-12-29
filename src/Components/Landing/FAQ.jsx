import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../../data/landingData";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      className="faq section-pad"
      id="preguntas"
      aria-labelledby="faq-title"
    >
      <div className="faq__inner section-shell">
        <div className="faq__intro">
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2 id="faq-title">
            Un primer espacio
            <br />
            <em>para orientarte.</em>
          </h2>
          <p>
            Información general para dar el primer paso. Cada situación requiere
            una evaluación particular.
          </p>
        </div>
        <div className="faq__list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;
            return (
              <article
                className={`faq-item${isOpen ? " faq-item--open" : ""}`}
                key={faq.question}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    {faq.question}
                    <ChevronDown size={19} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  className="faq-item__answer"
                  id={answerId}
                  hidden={!isOpen}
                >
                  <p>{faq.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
