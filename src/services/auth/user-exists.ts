'use client'

export default async function userExists(
    email: string
): Promise<{ status: number }> {
    try {
        const queryParams = new URLSearchParams({ email }).toString()
        const response = await fetch(
            `http://localhost:8080/api/users/user_exists?${queryParams}`,
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        )

        if (response.status === 404) {
            return { status: 404 }
        }

        return { status: response.status }
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Ocorreu um erro na conexão com o servidor')
        }
        throw error
    }
}
