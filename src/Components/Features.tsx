import { useTranslation } from "react-i18next";
import merge from "../assets/merge.png";
import lock from "../assets/lock.png";
import user from "../assets/user.png";
import report from "../assets/report.png";
import brain from "../assets/brain.png";
import language from "../assets/language.png";

export default function Features() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

 
  const iconMap: { [key: string]: string } = {
    merge,
    user,
    brain,
    lock,
    language,
    report,
  };

  
  const featuresList = t("features.list", { returnObjects: true }) as Array<{
    icon: string;
    title: string;
    highlight: string;
    desc: string;
  }>;

  return (
    <div className="features-container d-flex flex-column align-items-center justify-content-center py-5">
      <h2 className="main-text display-3 fw-medium text-center">
        {t("features.mainTitle")}
      </h2>
      
      <div className="container mt-5">
        <div className={`row g-5 ${isRTL ? "text-end" : "text-start"}`}>
          {featuresList.map((feature, index) => (
            <div className="col-md-4" key={index}>
              <div className="d-flex flex-column justify-content-center align-items-center h-100 p-4 text-center">
                <div
                  className="d-flex align-items-center justify-content-center mb-4"
                  style={{ height: "80px", width: "100%" }}
                >
                  <img
                    src={iconMap[feature.icon]}
                    alt={feature.icon}
                    style={{ maxWidth: "60px", height: "auto" }}
                  />
                </div>
                <div className="mt-4">
                  <h4 className="text-white">{feature.title}</h4>
                  <p className="grid-text">
                    <span className="fw-medium text-blue-highlight">
                      {feature.highlight}
                    </span>{" "}
                    {feature.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}