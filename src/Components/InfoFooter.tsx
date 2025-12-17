import { useTranslation } from "react-i18next";
import Logo1 from "../assets/Logo1.png";
import Logo2 from "../assets/Logo2.png";
import Logo3 from "../assets/Logo3.png";
import Logo4 from "../assets/Logo4.png";
import Logo5 from "../assets/Logo5.png";
import Logo6 from "../assets/Logo6.png";
import Logo7 from "../assets/Logo7.png";

export default function InfoFooter() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <div className="mt-5 text-center">
      
      <p className="footer-p px-3">
        {t("infoFooter.text")}
      </p>

      
      <div className={`img-container ${isRTL ? "flex-row-reverse" : ""}`}>
        <div className="d-flex flex-wrap justify-content-center align-items-center gap-4">
          <img src={Logo1} alt="logo1" className="footer-brand-img" />
          <img src={Logo2} alt="logo2" className="footer-brand-img" />
          <img src={Logo3} alt="logo3" className="footer-brand-img" />
          <img src={Logo4} alt="logo4" className="footer-brand-img" />
          <img src={Logo5} alt="logo5" className="footer-brand-img" />
        </div>
        
        <div className="my-4 d-flex flex-wrap justify-content-center align-items-center gap-4">
          <img src={Logo6} alt="logo6" className="footer-brand-img" />
          <img src={Logo7} alt="logo7" className="footer-brand-img" />
        </div>
      </div>
    </div>
  );
}