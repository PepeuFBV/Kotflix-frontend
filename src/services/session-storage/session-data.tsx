'use client'

// for seting data in sessionStorage
const setSessionStorage = (name: string, value: string) => {
    sessionStorage.setItem(name, value)
}

// for getting data from sessionStorage
const getSessionStorage = (name: string) => {
    return sessionStorage.getItem(name)
}

const removeFromSessionStorage = (name: string) => {
    sessionStorage.removeItem(name)
}

export { setSessionStorage, getSessionStorage, removeFromSessionStorage }
