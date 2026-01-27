import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        buy_now: "BUY NOW",
        ratings: "ratings",
        hindi_courses: "Hindi Courses",
        view_all: "View All",
      },
    },
    hi: {
      translation: {
        buy_now: "अभी खरीदें",
        ratings: "रेटिंग्स",
        hindi_courses: "हिंदी कोर्स",
        view_all: "सभी देखें",
      },
    },
  },
  lng: "en",          // default language
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
