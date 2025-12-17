import { useTranslation } from "react-i18next";
import Mic from "../assets/Mic.png";
import Question from "../assets/Question.png";
import right from "../assets/rightMark.png";
import sound from "../assets/Sound.png";
import bag from "../assets/Bag.png";
import Nauf from "../assets/naufLogo.png";

export default function HowItWorks() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const steps = [
    { icon: Mic, id: 1 },
    { icon: sound, id: 2 },
    { icon: Nauf, id: 3 },
    { icon: bag, id: 4 },
    { icon: Question, id: 5 },
    { icon: right, id: 6 },
  ];

  return (
    <div className={`mt-5 p-5 ${isRTL ? "text-end" : "text-start"}`}>
      <h2 className="main-text display-3 fw-medium">{t("howItWorks.mainTitle")}</h2>
      
      <div className="container timeline-container py-5">
        {steps.map((step, index) => {
          const isEven = (index + 1) % 2 === 0;
          
          
          const rowClass = isEven 
            ? (isRTL ? "flex-row" : "flex-row-reverse") 
            : (isRTL ? "flex-row-reverse" : "flex-row");

          return (
            <div className={`row align-items-center mb-5 ${rowClass}`} key={step.id}>
              
              <div className={`col-6 d-flex ${isEven ? (isRTL ? "justify-content-end pe-5" : "justify-content-start ps-5") : (isRTL ? "justify-content-start ps-5" : "justify-content-end pe-5")}`}>
                <img src={step.icon} className="timeline-icon" alt="icon" />
              </div>

             
              <div className={`col-6 ${isEven ? (isRTL ? "ps-5 text-start" : "text-end pe-5") : (isRTL ? "text-end pe-5" : "ps-5 text-start")}`}>
                <div className="step-number">{step.id}</div>
                <h4 className="fw-bold">{t(`howItWorks.step${step.id}.title`)}</h4>
                <p className="text-secondary">
                  {t(`howItWorks.step${step.id}.desc`)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}