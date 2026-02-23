import type { Metadata } from "next";
import "@/shared/styles/admin.css";
import { AdminLeftPanel } from "@/widgets/admin-left-panel/ui/admin-left-panel";
import { QueryProvider } from "@/shared/providers";
import { ConfirmProvider } from "@/shared/lib/confirm-dialog";

export const metadata: Metadata = {
    title: {
        template: "%s | Admin",
        default: "Dashboard | Admin",
    },
};

/**
 * RU: Основной layout админ-панели с провайдерами и боковой навигацией.
 * EN: Main admin layout with providers and sidebar navigation.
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
                    <ConfirmProvider>
                        <aside className="sticky top-8 h-fit shrink-0">
                            <AdminLeftPanel />
                        </aside>

                        <main className="flex-1 w-full min-w-0">
                            {children}
                        </main>
                    </ConfirmProvider>
                </QueryProvider>
            </body>
        </html>
    );
}
