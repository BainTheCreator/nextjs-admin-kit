"use client";

import { GoogleReCaptchaProvider as ReCaptchaProvider } from "react-google-recaptcha-v3";

/**
 * RU: Провайдер Google reCAPTCHA v3. Оборачивает дерево, в котором используется useGoogleReCaptcha.
 * EN: Google reCAPTCHA v3 provider that wraps the tree using useGoogleReCaptcha.
 * RU: Требует NEXT_PUBLIC_RECAPTCHA_SITE_KEY в .env. Скрывает бейдж reCAPTCHA через глобальный стиль.
 * EN: Requires NEXT_PUBLIC_RECAPTCHA_SITE_KEY in .env and hides the reCAPTCHA badge with global styles.
 */
export const GoogleRecaptchaProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    return (
        <ReCaptchaProvider
            reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? ""}
            scriptProps={{
                async: false,
                defer: false,
                appendTo: "head",
                nonce: undefined,
            }}
        >
            <style jsx global>{`
                .grecaptcha-badge {
                    visibility: hidden !important;
                }
            `}</style>

            {children}
        </ReCaptchaProvider>
    );
};
