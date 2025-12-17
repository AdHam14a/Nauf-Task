import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function FAQ() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState<number | null>(1);
    const isRTL = i18n.language === "ar";
    
  const faqs = t("faq.items", { returnObjects: true }) as Array<{ question: string, answer: string }>;

  return (
    <div className={`p-5 ${isRTL ? "text-end" : "text-start"}`}>
      <h2 className="main-text display-3 fw-medium mb-4">{t("faq.title")}</h2>
      
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`faq-card mb-4 ${open === index ? "active" : ""}`}
                onClick={() => setOpen(open === index ? null : index)}
              >
                <div className="d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center">
                    
                    <span
                      className={`faq-icon me-4 ${
                        open === index ? "text-blue" : "text-white"
                      }`}
                    >
                      {open === index ? "−" : "+"}
                    </span>
                    <h5
                      className={`faq-question mb-0 ${
                        open === index ? "text-blue" : "text-white"
                      }`}
                    >
                      {faq.question}
                    </h5>
                  </div>
                </div>

                <div
                  className={`faq-answer-wrapper ${
                    open === index ? "show" : ""
                  }`}
                >
                  <div className={`faq-answer pt-4 text-white ${isRTL ? "pe-5" : "ps-5"}`}>
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}