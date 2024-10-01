'use client'

import { Account } from '@/types/account'

export default async function fetchAccountSettings(
    token: string,
    profileId: number
): Promise<{ account: Account }> {
    try {
        const response = await fetch(
            'http://localhost:8080/user/get_settings_by_token',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token, profileId }),
            }
        )
        const data = await response.json()
        const accountResponse: Account = {
            hasConfirmedPayment: data.hasConfirmedPayment,
            profile: data.profile,
            profiles: data.profiles,
        }
        return { account: accountResponse }
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Server Connection Error')
        }
        throw error
    }
}
