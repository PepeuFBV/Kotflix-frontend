'use client'

// for seting data in sessionStorage
const setSessionStorage = (name: string, initialValue: string) => {
    sessionStorage.setItem(name, initialValue)
}

// for getting data from sessionStorage
const getSessionStorage = (name: string) => {
    return sessionStorage.getItem(name)
}

export { setSessionStorage, getSessionStorage }
