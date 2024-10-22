'use client'

import Image from 'next/image'
import { Movie } from '@/types/movie'
import { Season, Series } from '@/types/series'
import { DialogTitle, Rating } from '@mui/material'
import { AgeTag } from '@/components/ui/age-tag'
import { Button } from '@/components/ui/button'
import { MdOutlinePlayCircleFilled } from 'react-icons/md'
import {
    getSessionStorage,
    setSessionStorage,
} from '@/services/session-storage/session-data'
import { useRouter } from 'next/navigation'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTrigger,
} from '@/components/ui/dialog'
import MovieCardHeader from '@/components/core/MovieCard/MovieCardHeader'
import MovieCardContent from '@/components/core/MovieCard/MovieCardContent'
import { toast } from '@/components/ui/use-toast'
import axios from 'axios'
import { useState } from 'react'

interface ShowcaseProps {
    content: Movie | Series | undefined
}
const Showcase: React.FC<ShowcaseProps> = ({ content }) => {
    const router = useRouter()

    const isSeries = (content: Movie | Series): content is Series => {
        return (content as Series).seasons !== undefined
    }

    function calculateNumSeasons(seasons: Season[] | undefined): string {
        if (!seasons) {
            return ''
        }
        const num = seasons.length
        if (num === 1) {
            return `${num} temporada`
        } else {
            return `${num} temporadas`
        }
    }

    function generateImage(imagePath: string | undefined): string {
        // https://image.tmdb.org/t/p/[size]/[poster_path]
        const size = 'original'
        const baseUrl = 'https://image.tmdb.org/t/p/'
        return `${baseUrl}${size}${imagePath}`
    }

    function triggerPlay(content: Movie | Series) {
        if (content.videoUrl) {
            setSessionStorage('videoId', content.videoUrl.toString())
        }
        router.push('/play')
    }

    const [rating, setRating] = useState<number | null>(null)

    const handleRatingChange = (
        event: React.ChangeEvent<{}>,
        newValue: number | null
    ) => {
        setRating(newValue)
        if (newValue !== null && content) {
            saveUserRating(content.modelId, newValue)
        }
    }

    function saveUserRating(
        contentModelId: number | undefined,
        rating: number
    ) {
        if (!contentModelId) return

        const id = getSessionStorage('profile')
        if (id && contentModelId && !isNaN(rating)) {
            toast({
                title: 'Avaliação salva',
                description: 'Avaliação salva com sucesso',
            })
            axios
                .post(
                    'http://127.0.0.1:8000/rate_movie',
                    {
                        user_id: String(id),
                        movie_id: Number(contentModelId),
                        rating: parseFloat(String(rating)),
                    },
                    {
                        headers: {
                            'Content-Type': 'application/json',
                        },
                    }
                )
                .catch((error) => {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Erro ao salvar avaliação',
                    })
                    console.log(error)
                })
        } else {
            console.log('Invalid rating')
        }
    }

    if (!content) {
        // content fetch error
        return (
            <div className="flex h-full w-full">
                <div className="absolute -z-10 flex h-[78vh] min-w-full object-cover">
                    <div className="relative h-[70vh] w-full lg:h-full">
                        <Image
                            src={'/entrypage.png'}
                            alt={'Sem Filme'}
                            fill={true}
                            className="absolute -z-20 w-full object-cover"
                            loading="eager"
                            quality={100}
                        />
                        <div className="absolute -z-20 h-[70vh] w-full bg-gradient-to-r from-black via-black to-20% lg:h-[80vh]" />
                        <div className="absolute -z-20 h-[70vh] w-full bg-gradient-to-t from-black via-black to-15% lg:h-[80vh]" />
                        <div className="absolute -z-20 h-[70vh] w-full bg-gradient-to-tr from-black via-black lg:h-[80vh]" />
                    </div>
                </div>
            </div>
        )
    } else {
        return (
            <div className="flex h-full w-full">
                <div className="absolute -z-10 flex h-[78vh] min-w-full object-cover">
                    <div className="relative h-[70vh] w-full lg:h-full">
                        <Image
                            loader={({ src }) => src}
                            src={generateImage(content.posterUrl)}
                            alt={content.title ?? 'Filme'}
                            fill={true}
                            className="absolute -z-20 w-full object-cover"
                            loading="eager"
                            quality={100}
                        />
                        <div className="absolute -z-20 h-[70vh] w-full bg-gradient-to-r from-black via-black to-20% lg:h-[80vh]" />
                        <div className="absolute -z-20 h-[70vh] w-full bg-gradient-to-t from-black via-black to-15% lg:h-[80vh]" />
                        <div className="absolute -z-20 h-[70vh] w-full bg-gradient-to-tr from-black via-black lg:h-[80vh]" />
                    </div>
                </div>
                <div className="mx-16 mb-20 mt-28 flex h-full w-full flex-row md:mx-20">
                    <div className="flex w-full flex-col items-center space-y-6 md:basis-2/3 lg:basis-1/2">
                        <div className="flex items-center space-x-3">
                            <div className="flex flex-col items-center justify-center space-x-4 space-y-1">
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <span className="m-0 p-0 text-3xl">
                                                {content.title}
                                            </span>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p className="text-md">
                                                {content.alternativeTitle}
                                            </p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                                <Rating
                                    name="read-only"
                                    value={content.score ?? 3}
                                    precision={0.5}
                                    onChange={handleRatingChange}
                                />
                            </div>
                            <div className="w-px self-stretch bg-gradient-to-tr from-transparent via-neutral-500 opacity-20 dark:opacity-100"></div>
                            <div className="flex flex-col items-center space-y-1 lg:flex-row lg:space-x-4 lg:space-y-0">
                                <AgeTag age={content.rating} />
                                {content.releaseDate && (
                                    <p className="text-md">
                                        {content.releaseDate.substring(6, 10)}
                                    </p>
                                )}
                            </div>
                            {isSeries(content) && (
                                <div className="flex h-full items-center space-x-3">
                                    <div className="w-px self-stretch bg-gradient-to-tr from-transparent via-neutral-500 opacity-20 dark:opacity-100"></div>
                                    <div className="flex items-center space-x-4">
                                        <p className="text-md whitespace-nowrap">
                                            {calculateNumSeasons(
                                                content.seasons
                                            )}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="mx-3 flex h-48 items-center justify-center md:mx-8">
                            <p
                                style={{
                                    overflow: 'hidden',
                                    display: '-webkit-box',
                                    WebkitBoxOrient: 'vertical',
                                    WebkitLineClamp: 10,
                                }}
                                className="text-md text-balance text-center"
                            >
                                {content.description}
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            <Button
                                variant="default"
                                size="lg"
                                className="text-md h-14 py-4"
                                onClick={() => triggerPlay(content)}
                            >
                                <div className="flex flex-col">
                                    <div className="flex flex-col space-y-0">
                                        <div className="flex space-x-1">
                                            <MdOutlinePlayCircleFilled
                                                size={24}
                                            />
                                            <p>Assistir</p>
                                        </div>
                                        {
                                            /* todo: add content bar, current season and episode if previously watched */
                                            isSeries(content) ? (
                                                <p className="text-sm">S1 E1</p>
                                            ) : (
                                                <p></p>
                                            )
                                        }
                                    </div>
                                </div>
                            </Button>
                            <Dialog>
                                <DialogTrigger asChild>
                                    <div>
                                        <Button
                                            variant="secondary"
                                            size="default"
                                        >
                                            Informações
                                        </Button>
                                    </div>
                                </DialogTrigger>
                                <DialogContent className="max-w-[60rem]">
                                    <DialogHeader>
                                        <DialogTitle>
                                            <MovieCardHeader
                                                content={content}
                                            />
                                        </DialogTitle>
                                    </DialogHeader>
                                    <DialogDescription>
                                        <MovieCardContent content={content} />
                                    </DialogDescription>
                                </DialogContent>
                            </Dialog>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}

export default Showcase
