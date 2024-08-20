'use client'

export default async function createCode(email: string): Promise<{ status: number }> {
    try {
        const response = await fetch(
            'http://localhost:8080/api/auth/send_email_code_recovery',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            }
        )

        if (!response.ok) {
            throw new Error('Ocorreu um erro, tente novamente mais tarde')
        }

        const data = await response.json()
        return { status: data.status } // Return the status code
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Ocorreu um erro na conexão com o servidor')
        }
        throw error
    }
}
