import { cn } from "@/shared/utils"
import { AdminPageTitleProps } from "../types/admin-page-title.props"

/**
 * RU: Заголовок страницы админки (крупный белый текст с отступом снизу).
 * EN: Admin page title (large white text with bottom spacing).
 */
export const AdminPageTitle = ({
    title,
    className=""
}: AdminPageTitleProps) => {
    return (
        <p className={cn("text-[26px] text-white leading-[112%] mb-8", className)}>
            {title}
        </p>
    )
}
