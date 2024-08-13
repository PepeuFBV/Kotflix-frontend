'use server'

import { cookies } from 'next/headers'

export default async function setCookie(name: string, value: string) {
    await cookies().set({
        name: name,
        value: value,
        path: '/autenticacao/entrar',
    })
}
