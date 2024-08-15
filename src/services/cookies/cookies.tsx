'use server'

import { cookies } from 'next/headers'
import cookieObject from '@/services/cookies/cookie-object'

async function sendCookies(name: string, value: string, path: string) {
    cookies().set({
        name: name,
        value: value,
        path: path,
    })
}

async function getCookies() {
    const allCookies = cookies().getAll()
    const cookieArray: string[] = []
    allCookies.forEach((cookie) => {
        cookieArray.push(`${cookie.name}=${cookie.value}`)
    })
    return cookieArray
}

export { sendCookies, getCookies }
