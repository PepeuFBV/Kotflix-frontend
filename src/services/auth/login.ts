'use client'

export default async function login(
    email: string,
    password: string
): Promise<{
    token: string
    hasConfirmedEmail: boolean
    hasConfirmedPayment: boolean
    status: number
}> {
    try {
        const response = await fetch('http://localhost:8080/user/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        })

        if (response.status === 401) {
            throw new Error('Email ou senha inválidos')
        }

        const data = await response.json()
        return {
            token: data.token,
            hasConfirmedEmail: data.hasConfirmedEmail,
            hasConfirmedPayment: data.hasConfirmedPayment,
            status: response.status,
        } // Return the token, hasConfirmedEmail, hasConfirmedPayment and status
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Ocorreu um erro na conexão com o servidor')
        }
        throw error
    }
}
