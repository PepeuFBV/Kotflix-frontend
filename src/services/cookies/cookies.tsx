'use server'

import { cookies } from 'next/headers'
import { Cookie } from '@/services/cookies/cookie'

async function sendCookies(cookiesToSend: Cookie[], path: string) {
    cookiesToSend.forEach((cookie) => {
        cookies().set(cookie.name, cookie.value, { path: path })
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

async function clearCookies(path: string) {
    const allCookies = cookies().getAll()
    allCookies.forEach((cookie) => {
        cookies().set(cookie.name, '', { path: path, maxAge: 0 })
    })
}

export { sendCookies, getCookies, clearCookies }
