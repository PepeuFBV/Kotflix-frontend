'use server'

import { cookies } from 'next/headers'

async function sendCookies(name: string, value: string, path: string) {
    cookies().set({
        name: name,
        value: value,
        path: path,
    })
}

async function getCookies() {
    const allCookies = cookies()
    return allCookies
}

export { sendCookies, getCookies }
