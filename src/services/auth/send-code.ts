export default async function sendCode(
    email: string,
    code: string
): Promise<string> {
    const response = await fetch('http://localhost:8080/api/auth/send_code', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, code }),
    })

    if (response.status !== 200) {
        throw new Error(`Failed to send code: ${response.statusText}`)
    }

    const data = await response.json()
    return data.token
}
