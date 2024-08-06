export default function sendCode(email: string, code: string) {
    return true
    return fetch('http://localhost:8080/api/auth/send_code', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, code }),
    })
}
