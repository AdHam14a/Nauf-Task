import { useTranslation } from "react-i18next";
import benefitsImgEn from "../assets/Benefits.png";
import benefitsImgAr from "../assets/Benefits2.png";
import arrows from "../assets/arrows.png";
import trend from "../assets/trend.png";
import thunder from "../assets/thunder.png";
import smile from "../assets/smile.png";
import cable from "../assets/cable.png";

export default function Benefits() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const currentBenefitsImg = isRTL ? benefitsImgAr : benefitsImgEn;

  
  const iconMap: { [key: string]: string } = {
    trend,
    thunder,
    smile,
    cable,
    arrows,
  };

  
  const benefitsData = t("benefits.items", { returnObjects: true }) as Array<{
    icon: string;
    highlight: string;
    title: string;
    description: string;
  }>;

  return (
    <div className={`p-5 ${isRTL ? "text-end" : "text-start"}`}>
      
      <img src={currentBenefitsImg} alt="benefits" className="img-fluid mb-4" />

      <div className="container py-5">
        <div className="row g-4 justify-content-center">
          {benefitsData.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="card-custom h-100">
                
                <img
                  src={iconMap[item.icon]}
                  alt={item.icon}
                  className={`mb-3 ${item.icon !== "trend" ? "icon-blue" : ""}`}
                />

                
                <h4 className="fw-bold my-3">
                  <span className="text-blue">{item.highlight}</span>{" "}
                  {item.title}
                </h4>

                
                <p className="card-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
