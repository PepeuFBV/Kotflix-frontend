'use client'

import { Profile } from '@/types/profile'

export default async function fetchProfiles(
    token: string
): Promise<{ profiles: Profile[] }> {
    try {
        const response = await fetch(
            'http://localhost:8080/user/get_all_profiles',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token }),
            }
        )
        const data = await response.json()
        return { profiles: data }
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Server Connection Error')
        }
        throw error
    }
}
