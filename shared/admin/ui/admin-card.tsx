import { cn } from "@/shared/utils"
import { AdminCardProps } from "../types/admin-card.props"

/**
 * RU: Карточка-контейнер админки (тёмный фон, скругление, тень).
 * RU: Используется для блоков контента и левой панели.
 * EN: Admin card container (dark background, rounded corners, shadow).
 * EN: Used for content sections and the left sidebar.
 */
export const AdminCard = ({
    children,
    className=""
}: AdminCardProps) => {
    return (
        <div className={cn("bg-card shadow-card rounded-[20px]", className)}>
            {children}
        </div>
    )
}
