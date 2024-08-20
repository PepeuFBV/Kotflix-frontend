'use client'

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
                throw new Error('Email ou senha incorretos')
            }
            throw new Error('Ocorreu um erro, tente novamente mais tarde')
        }

        const data = await response.json()
        return { token: data.token, status: response.status } // Return the token and status code
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Ocorreu um erro na conexão com o servidor')
        }
        throw error
    }
}
