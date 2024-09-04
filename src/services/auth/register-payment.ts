export default async function registerPayment(
    token: string,
    payment: string
): Promise<{ status: number }> {
    try {
        const response = await fetch(
            'http://localhost:8080/user/auth/send_payment',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token, payment }),
            }
        )

        return { status: response.status }
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Network error')
        }
        throw error
    }
}
