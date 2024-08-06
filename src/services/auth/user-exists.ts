export default async function userExists(email: string): Promise<Response> {
    try {
        const response = await fetch(
            'http://localhost:8080/api/user/user_exists',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            }
        )

        return response
    } catch (error) {
        // Handle network or fetch errors
        console.error('Fetch error:', error)
        throw error
    }
}
