export default async function sendCode(
    email: string,
    password: string,
    code: string
): Promise<{ token: string; status: number }> {
    try {
        const response = await fetch(
            'http://localhost:8080/api/auth/confirm_code',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password, code }),
            }
        )

        if (response.status !== 200) {
            throw new Error(`Code is wrong: ${response.statusText}`)
        }

        const data = await response.json()
        return { token: data.token, status: response.status } // Return the token and status code
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Network error')
        }
        throw error
    }
}
