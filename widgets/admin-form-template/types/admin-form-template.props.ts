import type { ReactNode } from "react";

export interface AdminFormTemplateProps {
    title: string;
    children: ReactNode;
    error?: string;
    loading?: boolean;
    onSuccess: () => void;
    onCancel: () => void;
}