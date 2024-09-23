'use client'

export default async function createCode(
    email: string
): Promise<{ status: number }> {
    try {
        const response = await fetch(
            'http://localhost:8080/user/auth/send_email_code_email',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            }
        )

        const data = await response.json()
        return { status: data.status } // Return the status code
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Ocorreu um erro na conexão com o servidor')
        }
        throw error
    }
}
