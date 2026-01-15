import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLang = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  return (
    <div className="flex gap-2">
      <button onClick={() => changeLang("en")}>EN</button>
      <button onClick={() => changeLang("hi")}>HI</button>
    </div>
  );
};

export default LanguageSwitcher;
