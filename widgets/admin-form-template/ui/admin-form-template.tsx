import { AdminButton, AdminFormError, AdminPageTitle } from "../../../shared/admin";
import type { AdminFormTemplateProps } from "../types/admin-form-template.props";

/**
 * RU: Шаблон формы в админ-панели с заголовком и кнопками действий.
 * EN: Admin form template with title and action buttons.
 */
export const AdminFormTemplate = ({ 
    title, 
    children, 
    error, 
    loading, 
    onSuccess,
    onCancel 
}: AdminFormTemplateProps) => (
    <div>
        <div className="flex items-center justify-between">
            <AdminPageTitle title={title} className="mb-0!" />

            {error && <AdminFormError error={error} />}

            <div className="grid grid-cols-2 gap-2">
                <AdminButton
                    variant="secondary"
                    disabled={loading}
                    onClick={onCancel}
                    className={BUTTON_CLASS}
                >
                    Отмена
                </AdminButton>
                <AdminButton
                    loading={loading}
                    disabled={loading}
                    onClick={onSuccess}
                    className={BUTTON_CLASS}
                >
                    Сохранить
                </AdminButton>
            </div>
        </div>

        <div>
            {children}
        </div>
    </div>
)