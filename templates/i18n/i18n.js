import i18n from "i18next";
import { initReactI18next } from "react-i18next";
i18n.use(initReactI18next).init({ lng: "en", fallbackLng: "en", interpolation: { escapeValue: false }, resources: { en: { translation: require("./locales/en/translation.json") }, he: { translation: require("./locales/he/translation.json") } } });
export default i18n;
