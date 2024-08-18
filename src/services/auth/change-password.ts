export default async function login(
    token: string,
    password: string
): Promise<{ status: number }> {
    try {
        const response = await fetch('http://localhost:8080/', {
            //TODO
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ token, password }),
        })

        if (!response.ok) {
            // Handle non-200 responses
            const errorText = await response.text()
            throw new Error(
                `HTTP error! Status: ${response.status}, Message: ${errorText}`
            )
        }

        return { status: response.status } // Return the status code
    } catch (error) {
        // Handle network or fetch errors
        throw error
    }
}
