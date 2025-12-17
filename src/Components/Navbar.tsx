import { useTranslation } from "react-i18next";
import Logo from "../assets/Logo.png";

export default function Navbar() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "ar" : "en";
    i18n.changeLanguage(newLang);
    localStorage.setItem("lang", newLang);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-transparent p-4">
      <div className="container-fluid px-md-5">
        
        
        <a className="navbar-brand" href="#">
          <img src={Logo} alt="Logo" height="40" />
        </a>

        
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto gap-lg-5 text-center mt-4 mt-lg-0">
            <li className="nav-item">
              <a className="nav-link links active" href="#">{t("navbar.home")}</a>
            </li>
            <li className="nav-item">
              <a className="nav-link links" href="#">{t("navbar.features")}</a>
            </li>
            <li className="nav-item">
              <a className="nav-link links" href="#">{t("navbar.about")}</a>
            </li>
            <li className="nav-item">
              <a className="nav-link links" href="#">{t("navbar.platforms")}</a>
            </li>
            <li className="nav-item">
              <a className="nav-link links" href="#">{t("navbar.testimonials")}</a>
            </li>
          </ul>

          
          <div className="d-flex justify-content-center mt-3 mt-lg-0">
            <button 
              onClick={toggleLanguage} 
              className="btn btn-outline-light rounded-pill px-4 btn-sm fw-bold"
              style={{ borderColor: "rgba(25, 113, 157, 0.5)" }}
            >
              {i18n.language === "en" ? "العربية" : "English"}
            </button>
          </div>
        </div>

      </div>
    </nav>
  );
}