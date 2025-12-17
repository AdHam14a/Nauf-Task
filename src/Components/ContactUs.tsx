import { useTranslation } from "react-i18next";
import mic from "../assets/FuturisticMic.png";

export default function ContactUs() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <div className="container py-5 mt-5">
      
      <div className={`row align-items-center g-5 ${isRTL ? "flex-row-reverse" : ""}`}>
        
        
        <div className={`col-lg-7 ${isRTL ? "text-end" : "text-start"}`}>
          <div className="mb-4">
            <div className="contact-graphic-circle">
              <img
                src={mic}
                alt="AI Voice"
                className="img-fluid mic-icon-glow"
              />
            </div>
          </div>

          <h1 className="display-4 fw-medium text-white mb-3">
            {t("contact.title_part1")} <br />
            <span className="text-blue-highlight">{t("contact.title_highlight")}</span> <br />
            {t("contact.title_part2")}
          </h1>

          
          <p className={`text-secondary ${isRTL ? "ps-lg-5" : "pe-lg-5"}`}>
            {t("contact.description")}
          </p>
        </div>

        
        <div className="col-lg-5">
          <div className="contact-form-card">
            <form className={`bg-transparent ${isRTL ? "text-end" : "text-start"}`}>
              
              <div className="mb-4 bg-transparent">
                <label className="form-label text-secondary small bg-transparent d-block">
                  {t("contact.labels.name")}
                </label>
                <input
                  type="text"
                  className="form-control custom-input"
                  placeholder={t("contact.placeholders.name")}
                />
              </div>

              <div className="mb-4 bg-transparent">
                <label className="form-label text-secondary small bg-transparent d-block">
                  {t("contact.labels.company")}
                </label>
                <input
                  type="text"
                  className="form-control custom-input"
                  placeholder={t("contact.placeholders.company")}
                />
              </div>

              <div className="mb-4 bg-transparent">
                <label className="form-label text-secondary small bg-transparent d-block">
                  {t("contact.labels.email")}
                </label>
                <input
                  type="email"
                  className="form-control custom-input"
                  placeholder={t("contact.placeholders.email")}
                />
              </div>

              <div className="mb-4 bg-transparent">
                <label className="form-label text-secondary small bg-transparent d-block">
                  {t("contact.labels.phone")}
                </label>
                <input
                  type="tel"
                  className="form-control custom-input text-start"
                  placeholder={t("contact.placeholders.phone")}
                  style={{ direction: 'ltr' }} 
                />
              </div>

              <div className="mb-5 bg-transparent">
                <label className="form-label text-secondary small bg-transparent d-block">
                  {t("contact.labels.message")}
                </label>
                <textarea
                  className="form-control custom-input"
                  rows={4}
                  placeholder={t("contact.placeholders.message")}
                ></textarea>
              </div>

              <div className="text-center bg-transparent">
                <button
                  type="submit"
                  className="btn btn-light rounded-pill px-5 py-3 fw-bold w-100 mb-2"
                >
                  {t("contact.button")}
                </button>
                <small className="text-secondary bg-transparent">
                  {t("contact.subtext")}
                </small>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}