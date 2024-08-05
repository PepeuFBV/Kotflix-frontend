type PaymentMethod = {
    cardName: string
    cardNumber: string
    cardExpirationMonth: string
    cardExpirationYear: string
    cardCVV: string
    country: string
    cpf: string
}

export default function register(
    email: string,
    password: string,
    paymentMethod: PaymentMethod
) {
    return fetch('http://localhost:8080/api/users/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, paymentMethod }),
    })
}
