export default async function login(
    email: string,
    password: string
): Promise<Response> {
    try {
        const response = await fetch('http://localhost:8080/api/users/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        })

        if (!response.ok) {
            // Handle non-200 responses
            const errorText = await response.text()
            throw new Error(
                `HTTP error! Status: ${response.status}, Message: ${errorText}`
            )
        }

        return response
    } catch (error) {
        // Handle network or fetch errors
        console.error('Fetch error:', error)
        throw error
    }
}
