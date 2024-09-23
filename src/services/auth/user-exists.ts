'use client'

export default async function userExists(email: string): Promise<number> {
    try {
        const response = await fetch(
            'http://localhost:8080/user/auth/user_exists',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            }
        )

        return response.status
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Ocorreu um erro na conexão com o servidor')
        }
        throw error
    }
}
