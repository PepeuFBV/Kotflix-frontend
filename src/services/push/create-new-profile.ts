'use client'

import { Profile } from '@/types/profile'

export default async function pushNewProfile(
    token: string,
    profile: Profile
): Promise<void> {
    const name = profile.name
    const isChildProfile = profile.age
    const image = profile.image

    try {
        const response = await fetch(
            'http://localhost:8080/api/profiles/register_by_token',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token, name, isChildProfile, image }),
            }
        )

        // check if the response body is empty
        const text = await response.text()
        const data = text ? JSON.parse(text) : {}

        if (response.status !== 201) {
            console.error(`Error: ${data.status}`)
        }
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Server Connection Error')
        }
        throw error
    }
}
