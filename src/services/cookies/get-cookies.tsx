'use server'

import { cookies } from 'next/headers'

export default async function getCookies() {
    const allCookies = cookies()
    return allCookies
}
