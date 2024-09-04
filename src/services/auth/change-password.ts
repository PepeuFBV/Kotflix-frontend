export default async function login(
    token: string,
    password: string
): Promise<number> {
    try {
        const response = await fetch(
            'http://localhost:8080/user/auth/change_password',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token, password }),
            }
        )

        return response.status
    } catch (error) {
        // Handle network or fetch errors
        throw error
    }
}
