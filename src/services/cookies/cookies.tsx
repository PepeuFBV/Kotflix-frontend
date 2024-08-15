'use server'

import { cookies } from 'next/headers'

export default async function sendCookies(
    name: string,
    value: string,
    path: string
) {
    cookies().set({
        name: name,
        value: value,
        path: path,
    })
}
