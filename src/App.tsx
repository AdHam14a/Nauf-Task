import { useTranslation } from "react-i18next";
import "./App.css";
import Master from "./Components/Master";
import { useEffect } from "react";

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);
  
  return (
    <>
      <Master />
    </>
  );
}

export default App;
