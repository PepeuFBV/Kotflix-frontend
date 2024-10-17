'use client'

import {
    getSessionStorage,
    removeFromSessionStorage,
} from '@/services/session-storage/session-data'
import { useEffect, useState } from 'react'
import ReactPlayer from 'react-player'

export default function Play() {
    const [videoId, setVideoId] = useState<string>()

    useEffect(() => {
        getVideoId()
    }, [])

    function getVideoId() {
        const id = getSessionStorage('videoId')
        setVideoId('https://www.youtube.com/watch?v=' + id)
        removeFromSessionStorage('videoId')
    }

    return (
        <div className="h-screen w-screen">
            <ReactPlayer
                url={videoId}
                width="100%"
                height="100%"
                controls={true}
                volume={0.5}
            />
        </div>
    )
}
