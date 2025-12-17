import { useTranslation } from "react-i18next";
import star from "../assets/stars.png";
import arrow from "../assets/rightArrow.png";
import phone1 from "../assets/Phone1.png";
import phone2 from "../assets/Phone2.png";

export default function CrossSite() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <div className="container-fluid bg-black text-white py-5 text-center cross-site">
      
      <div className="d-flex justify-content-center mb-4">
        <span className="px-4 py-2 d-flex align-items-center main-header rounded-5">
          <img
            src={star}
            alt="sparkle"
            className={`${isRTL ? "ms-2" : "me-2"} bg-transparent`}
            style={{ width: "16px" }}
          />
          {t("crossSite.badge")}
        </span>
      </div>

      
      <h2 className="display-4 fw-medium mb-3">
        {t("crossSite.title")}
      </h2>
      <p
        className="text-white mx-auto mb-5"
        style={{ maxWidth: "600px" }}
      >
        {t("crossSite.description")}
      </p>

      
      <div className="d-flex flex-column flex-md-row align-items-center justify-content-center gap-4 mt-5">
        
        
        <div className="phone-mockup-wrapper">
          <img
            src={phone1}
            alt="Phone view before"
            className="img-fluid rounded-5 shadow-lg"
          />
        </div>

        
        <div className="d-flex align-items-center justify-content-center">
          <div className={`middle-arrow ${isRTL ? "flipped-rtl" : ""}`}>
            <img src={arrow} alt="arrow" className="w-75"/>
          </div>
        </div>

        
        <div className="phone-mockup-wrapper">
          <img
            src={phone2}
            alt="Phone view after"
            className="img-fluid rounded-5 shadow-lg"
          />
        </div>

      </div>
    </div>
  );
}