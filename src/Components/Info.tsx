import { useTranslation } from "react-i18next";
import phone from "../assets/Phone.png";
import arrow from "../assets/arrow.png";
import InfoFooter from "./InfoFooter";

export default function Info() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <div className="text-center mt-5">
      
      <a className="links active">
        {t("hero.badge")}
      </a>

      
      <h1 className="m-5 display-3 fw-medium">
        {t("hero.title_part1")}
        <br /> 
        {t("hero.title_part2")}
      </h1>

      
      <p className="px-3">
        {t("hero.description_part1")}
        <br className="d-none d-md-block" /> 
        {t("hero.description_part2")}
      </p>

      <div className="d-flex flex-column align-items-center justify-content-center mt-5">
        <button className="btn btn-light px-4 mb-4 rounded-4 fw-bold d-flex align-items-center gap-2">
          {t("hero.button")} 
          <img 
            src={arrow} 
            alt="arrow" 
            className="bg-light" 
            style={{ 
              transform: isRTL ? "rotate(180deg)" : "none", 
              transition: "transform 0.3s ease" 
            }} 
          />
        </button>

        <img
          src={phone}
          alt="phone"
          className="img-fluid"
          style={{ maxWidth: "100%", height: "auto" }}
        />
      </div>

      <InfoFooter />
    </div>
  );
}