export default async function registerPayment(
    token: string,
    paymentMethod: string
): Promise<{ status: number }> {
    try {
        const response = await fetch(
            'http://localhost:8080/api/payment/register',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token, paymentMethod }),
            }
        )

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Unauthorized')
            }
            const errorText = await response.text()
            throw new Error(
                `HTTP error! Status: ${response.status}, Message: ${errorText}`
            )
        }

        return { status: response.status }
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Network error')
        }
        throw error
    }
}
