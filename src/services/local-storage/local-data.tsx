'use client'

import { useState, useEffect } from 'react'

// for setting data in localStorage
const setLocalStorage = (name: string, initialValue: string) => {
    localStorage.setItem(name, initialValue)
}

// for getting data from localStorage
const getLocalStorage = (name: string): string | null => {
    return localStorage.getItem(name)
}

export { setLocalStorage, getLocalStorage }
