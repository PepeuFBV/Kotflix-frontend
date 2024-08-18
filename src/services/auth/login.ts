export default async function login(
    email: string,
    password: string
): Promise<{ token: string; status: number }> {
    try {
        const response = await fetch('http://localhost:8080/api/users/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        })

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Incorrect email or password')
            }
            const errorText = await response.text()
            throw new Error(
                `HTTP error! Status: ${response.status}, Message: ${errorText}`
            )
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
