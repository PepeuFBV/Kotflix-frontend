'use client'

// for seting data in sessionStorage
const setSessionStorage = (name: string, value: string) => {
    if (typeof window !== 'undefined' && window.sessionStorage) {
        sessionStorage.setItem(name, value)
    }
    return null
}

// for getting data from sessionStorage
const getSessionStorage = (name: string) => {
    if (typeof window !== 'undefined' && window.sessionStorage) {
        return sessionStorage.getItem(name)
    }
    return null
}

const removeFromSessionStorage = (name: string) => {
    if (typeof window !== 'undefined' && window.sessionStorage) {
        sessionStorage.removeItem(name)
    }
    return null
}

export { setSessionStorage, getSessionStorage, removeFromSessionStorage }
