import 'intl-pluralrules';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';
import { I18nManager } from 'react-native';

// Initialize translations
const resources = {
    en: {
        translation: {
            "common.welcome": "Welcome back",
            "common.live_now": "LIVE NOW",
            "common.see_all": "See All",
            "common.coming_up": "Coming Up",
            "common.search": "Search teams, leagues, sports...",
            "common.discover": "Discover Events",
            "common.match_center": "Match Center",
            "common.timeline": "Timeline",
            "common.stats": "Stats",
            "common.lineups": "Lineups",
            "common.score_match": "Score Match",
            "common.undo": "Undo",
            "nav.home": "Home",
            "nav.explore": "Explore",
            "nav.my_events": "My Events",
            "nav.alerts": "Alerts",
            "nav.profile": "Profile",
        }
    },
    ar: { // Arabic example for RTL
        translation: {
            "common.welcome": "مرحباً بعودتك",
            "common.live_now": "مباشر الآن",
            "common.see_all": "عرض الكل",
            "common.coming_up": "القادمة",
            "common.search": "ابحث عن الفرق، والبطولات، والرياضات...",
            "common.discover": "اكتشف الأحداث",
            "common.match_center": "مركز المباراة",
            "common.timeline": "الجدول الزمني",
            "common.stats": "الإحصائيات",
            "common.lineups": "التشكيلات",
            "common.score_match": "تسجيل المباراة",
            "common.undo": "تراجع",
            "nav.home": "الرئيسية",
            "nav.explore": "اكتشف",
            "nav.my_events": "أحداثي",
            "nav.alerts": "تنبيهات",
            "nav.profile": "الملف الشخصي",
        }
    }
};

const locales = getLocales();
const currentLocale = locales.length > 0 ? locales[0].languageCode : 'en';

// Force RTL if language is Arabic or Hebrew
const isRTL = currentLocale === 'ar' || currentLocale === 'he';
I18nManager.allowRTL(isRTL);
I18nManager.forceRTL(isRTL);

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: currentLocale || 'en',
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
        compatibilityJSON: 'v4',
    });

export default i18n;
