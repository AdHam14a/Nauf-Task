import { useTranslation } from "react-i18next";
import Nauf from "../assets/Nauf-Footer.png";
import Facebook from "../assets/facebook.png";
import Instagram from "../assets/Instagram.png";
import LinkedIn from "../assets/Linkedin.png";
import X from "../assets/X.png";

export default function Footer() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <footer className="footer-section pt-5 pb-4">
      <div className="container">
        
        
        <div className="d-flex align-items-center mb-5">
          <img 
            src={Nauf} 
            alt="Nouf Logo" 
            className={`footer-logo ${isRTL ? "ms-4" : "me-4"}`} 
          />
          <div className="footer-line-top flex-grow-1"></div>
        </div>

        
        <div className={`row mb-5 ${isRTL ? "text-end" : "text-start"}`}>
         
          <div className="col-6 col-md-3 mb-4">
            <h6 className="text-white fw-bold mb-4">{t("footer.sections.about.title")}</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#">{t("footer.sections.about.overview")}</a></li>
              <li><a href="#">{t("footer.sections.about.careers")}</a></li>
              <li><a href="#">{t("footer.sections.about.press")}</a></li>
              <li><a href="#">{t("footer.sections.about.testimonials")}</a></li>
            </ul>
          </div>

         
          <div className="col-6 col-md-3 mb-4">
            <h6 className="text-white fw-bold mb-4">{t("footer.sections.resources.title")}</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#">{t("footer.sections.resources.blog")}</a></li>
              <li><a href="#">{t("footer.sections.resources.help")}</a></li>
              <li><a href="#">{t("footer.sections.resources.webinars")}</a></li>
              <li><a href="#">{t("footer.sections.resources.cases")}</a></li>
            </ul>
          </div>

         
          <div className="col-6 col-md-3 mb-4">
            <h6 className="text-white fw-bold mb-4">{t("footer.sections.support.title")}</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#">{t("footer.sections.support.contact")}</a></li>
              <li><a href="#">{t("footer.sections.support.tech")}</a></li>
              <li><a href="#">{t("footer.sections.support.feedback")}</a></li>
              <li><a href="#">{t("footer.sections.support.forum")}</a></li>
            </ul>
          </div>

          
          <div className="col-6 col-md-3 mb-4">
            <h6 className="text-white fw-bold mb-4">{t("footer.sections.connect.title")}</h6>
            <ul className="list-unstyled footer-links">
              <li>
                <a href="#">
                  <img src={Instagram} alt="Instagram" className={isRTL ? "ms-2" : "me-2"} /> Instagram
                </a>
              </li>
              <li>
                <a href="#">
                  <img src={Facebook} alt="facebook" className={isRTL ? "ms-2" : "me-2"} /> Facebook
                </a>
              </li>
              <li>
                <a href="#">
                  <img src={X} alt="X" className={isRTL ? "ms-2" : "me-2"} /> {t("footer.sections.connect.twitter")}
                </a>
              </li>
              <li>
                <a href="#">
                  <img src={LinkedIn} alt="LinkedIn" className={isRTL ? "ms-2" : "me-2"} /> LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        
        <div className="footer-line-bottom mb-4"></div>

        
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p className="text-secondary small mb-3 mb-md-0">
            {t("footer.copyright")}
          </p>
          <div className="legal-links d-flex gap-4">
            <a href="#" className="text-secondary small text-decoration-none">
              {t("footer.legal.terms")}
            </a>
            <a href="#" className="text-secondary small text-decoration-none">
              {t("footer.legal.privacy")}
            </a>
            <a href="#" className="text-secondary small text-decoration-none">
              {t("footer.legal.security")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}