'use server'

import { redirect } from "next/navigation";
import { cookies } from "next/headers"

/**
 * RU: Очищает токен авторизации и перенаправляет на страницу входа.
 * EN: Clears the auth token and redirects to the sign-in page.
 */
export const logout = async () => {
    const cookieStore = await cookies()

    cookieStore.delete('accessToken');

    redirect('/admin/auth');
}
