"use client";

import { Button } from "@/components/ui/button";
import { useChangeLocale, useCurrentLocale, useI18n } from "@/locales/client";
import { GB, FR } from 'country-flag-icons/react/3x2';


export function LanguageSelector() {
    const changeLocale = useChangeLocale()
    const language = useCurrentLocale()
    const t = useI18n()

    if (language == "en") {
        return (
            <Button onClick={() => changeLocale('fr')} variant="ghost" size="sm" className="h-8 w-10 px-0">
                <GB title="English" className="w-6 h-auto" />
                <span className="sr-only">{t('common.changeLanguage')}</span>
            </Button>
        );
    }
    else if (language == "fr") {
        return (
            <Button onClick={() => changeLocale('en')} variant="ghost" size="sm" className="h-8 w-10 px-0">
                <FR title="Français" className="w-6 h-auto" />
                <span className="sr-only">{t('common.changeLanguage')}</span>
            </Button>
        );
    }

}
