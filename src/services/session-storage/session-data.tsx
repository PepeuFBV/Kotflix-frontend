'use client'

import { useState, useEffect } from 'react'

// for seting data in sessionStorage
const useSessionStorage = (name: string, initialValue: string) => {
    const [value, setValue] = useState<string>(() => {
        const storedValue = sessionStorage.getItem(name)
        return storedValue !== null ? storedValue : initialValue
    })

    useEffect(() => {
        sessionStorage.setItem(name, value)
    }, [name, value])

    return [value, setValue] as const
}

// for getting data from sessionStorage
const getSessionStorage = (name: string) => {
    return sessionStorage.getItem(name)
}

export { useSessionStorage, getSessionStorage }
