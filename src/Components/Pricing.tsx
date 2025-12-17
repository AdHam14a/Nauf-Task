import { useTranslation } from "react-i18next";
import bolt from "../assets/bolt.png";
import scale from "../assets/scale.png";
import talk from "../assets/talk.png";
import sar from "../assets/SAR.png";

export default function Pricing() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <div className={`p-5 ${isRTL ? "text-end" : "text-start"}`}>
      <h2 className="main-text display-3 fw-medium">{t("pricing.badge")}</h2>
      
      <div className="container py-5 mt-5">
        <div className={`row align-items-center ${isRTL ? "flex-row-reverse" : ""}`}>
          
          
          <div className="col-md-6">
            <h1 className="display-4 fw-bold text-white mb-4">
              {t("pricing.title_part1")} <br /> {t("pricing.title_part2")}
            </h1>

            <p className={`text-secondary mb-5 ${isRTL ? "ms-auto" : ""}`} style={{ maxWidth: "400px" }}>
              {t("pricing.description")}
            </p>

            <div className="mb-4">
              <h2 className="display-5 fw-bold text-blue-highlight mb-1">
                {t("pricing.price_tag")}
              </h2>
              <p className="text-secondary small">{t("pricing.price_subtext")}</p>
            </div>

            
            <ul className="list-unstyled mb-5 p-0">
              <li className="d-flex align-items-center mb-3 text-secondary small">
                <img src={talk} alt="icon" className={`${isRTL ? "ms-2" : "me-2"} icon-small`} />
                {t("pricing.features.automation")}
              </li>
              <li className="d-flex align-items-center mb-3 text-secondary small">
                <img src={bolt} alt="icon" className={`${isRTL ? "ms-2" : "me-2"} icon-small`} />
                {t("pricing.features.setup")}
              </li>
              <li className="d-flex align-items-center mb-3 text-secondary small">
                <img src={scale} alt="icon" className={`${isRTL ? "ms-2" : "me-2"} icon-small`} />
                {t("pricing.features.scaling")}
              </li>
            </ul>

            <button className="btn btn-light rounded-5 px-5 py-2 fw-bold">
              {t("pricing.button")}
            </button>
          </div>

          
          <div className="col-md-6 d-flex justify-content-center position-relative mt-5 mt-md-0">
            <div className="pricing-wrapper">
              <img
                src={sar}
                alt="graphic"
                className="img-fluid sar"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}