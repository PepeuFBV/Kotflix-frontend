'use client'

export default async function changeProfileName(
    token: string,
    profileId: number
): Promise<void> {
    try {
        const response = await fetch(
            'http://localhost:8080/api/accounts/change_name',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token, profileId }),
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
