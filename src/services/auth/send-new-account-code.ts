export default async function sendNewAccountCode(
    token: string
): Promise<{ status: number }> {
    try {
        const response = await fetch(
            'http://localhost:8080/user/auth/send_email_code',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token }),
            }
        )

        return { status: response.status }
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Network error')
        }
        throw error
    }
}
