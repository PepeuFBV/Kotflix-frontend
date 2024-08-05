export default function sendEmailCode(email: string) {
    return true
    return fetch('http://localhost:8080/api/auth/send-email-code', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
    })
}
