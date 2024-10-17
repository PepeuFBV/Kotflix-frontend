const profilePics = [
    '/profiles/1.jpg',
    '/profiles/2.jpg',
    '/profiles/3.jpg',
    '/profiles/4.jpg',
    '/profiles/5.jpg',
    '/profiles/6.jpg',
    '/profiles/7.jpg',
    '/profiles/8.jpg',
    '/profiles/9.jpg',
    '/profiles/10.jpg',
    '/profiles/11.jpg',
]

function getProfilePic(option: number | string | undefined): string {
    if (typeof option === 'string') {
        const index = parseInt(option, 10) - 1
        if (!isNaN(index) && index >= 0 && index < profilePics.length) {
            return profilePics[index]
        }
    } else if (typeof option === 'number') {
        if (option >= 1 && option <= profilePics.length) {
            return profilePics[option - 1]
        }
    }
    console.log('Option is outside the valid range (1-11):', option)
    return '/default-user.png'
}

function getAllPics(): string[] {
    return profilePics
}

export { getProfilePic, getAllPics }
