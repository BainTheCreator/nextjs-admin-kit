import { AdminFormErrorProps } from "../../types/admin-form-error.props";

/**
 * RU: Компонент вывода ошибки формы в админ-панели.
 * EN: Form error display component for admin UI.
 */
export const AdminFormError = ({ error }: AdminFormErrorProps) => {
    return (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-lg text-sm font-medium">
            {error}
        </div>
    );
};
