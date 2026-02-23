import type { Metadata } from "next";
import "@/shared/styles/admin.css";
import { QueryProvider } from "@/shared/providers";

export const metadata: Metadata = {
    title: "Вход в систему | Admin",
};

/**
 * RU: Layout для страниц авторизации административной части.
 * EN: Layout for admin authentication pages.
 */
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ru">
            <body className={`${onest.variable} bg-background min-h-screen antialiased py-8 px-5 flex gap-8`}>
                <QueryProvider>
                    <main className="flex-1 w-full min-w-0">
                        {children}
                    </main>
                </QueryProvider>
            </body>
        </html>
    );
}
