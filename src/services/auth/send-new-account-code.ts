export default async function sendNewAccountCode(
    email: string,
    password: string
): Promise<{ status: number }> {
    try {
        const response = await fetch(
            'http://localhost:8080/api/auth/send_email_code',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            }
        )

        if (!response.ok) {
            const errorText = await response.text()
            throw new Error(
                `HTTP error! Status: ${response.status}, Message: ${errorText}`
            )
        }

        const data = await response.json()
        return { status: data.status }
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Network error')
        }
        throw error
    }
}
