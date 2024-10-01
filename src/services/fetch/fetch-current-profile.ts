'use client'

import { Profile } from '@/types/profile'

export default async function fetchProfiles(
    token: string,
    profileId: string
): Promise<{ profile: Profile }> {
    try {
        const response = await fetch('http://localhost:8080/user/get_profile', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ token, profileId }),
        })
        const data = await response.json()
        const profileResponse: Profile = {
            id: data.id,
            name: data.name,
            image: data.image,
            age: data.isChildProfile,
        }
        return { profile: profileResponse }
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Server Connection Error')
        }
        throw error
    }
}
