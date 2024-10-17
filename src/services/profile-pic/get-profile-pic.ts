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

export default function getProfilePic(option: number | undefined): string {
    if (option === undefined || option < 1 || option > profilePics.length) {
        return '/default-user.png'
    }
    return profilePics[option - 1]
}
