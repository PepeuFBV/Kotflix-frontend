export default async function register(
    email: string,
    password: string
): Promise<string> {
    const response = await fetch('http://localhost:8080/user/auth/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    })

    if (response.status === 409) {
        throw new Error('User already exists') // user already exists, so take the current user to the login page (with the email filled in)
    }

    const data = await response.json()
    return data.token // assuming the token is returned in the 'token' field
}
