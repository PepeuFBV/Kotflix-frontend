'use client'

import { useState, useEffect } from 'react'

// for seting data in localStorage
const useLocalStorage = (name: string, initialValue: string) => {
    const [value, setValue] = useState<string>(() => {
        const storedValue = localStorage.getItem(name)
        return storedValue !== null ? storedValue : initialValue
    })

    useEffect(() => {
        localStorage.setItem(name, value)
    }, [name, value])

    return [value, setValue] as const
}

// for getting data from localStorage
const getLocalStorage = (name: string) => {
    return localStorage.getItem(name)
}

export { useLocalStorage, getLocalStorage }
