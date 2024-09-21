import Image from 'next/image'
import { Movie } from '@/types/movie'
import { Series } from '@/types/series'
import { Rating } from '@mui/material'
import { AgeTag } from '@/components/ui/age-tag'
import { Button } from '@/components/ui/button'

interface ShowcaseProps {
    content: Movie | Series
}

const Showcase: React.FC<ShowcaseProps> = ({ content }) => {
    const isSeries = (content: Movie | Series): content is Series => {
        return (content as Series).seasons !== undefined
    }

    function calculateNumSeasons(seasons: number) {
        if (seasons === 1) {
            return `${seasons} temporada`
        } else {
            return `${seasons} temporadas`
        }
    }

    if (!content) {
        return <div>Loading...</div>
    } else {
        return (
            <div className="flex h-full w-full">
                {/* <div className="absolute -z-10 flex h-1/2 min-w-full object-cover">
                <Image
                    src="/entrypage.png"
                    alt={movie.title}
                    width={1920}
                    height={1080}
                    className="h-full w-full object-cover"
                    style={{
                        boxShadow: '-50px 50px 100px 75px rgba(0, 0, 0, 0.8)',
                    }}
                    loading="eager"
                />
            </div> */}
                <div className="mx-20 my-20 flex h-full w-full flex-row">
                    <div className="flex w-full basis-1/2 flex-col items-center space-y-6">
                        <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-4">
                                <h2 className="text-3xl">{content.title}</h2>
                                <Rating name="read-only" value={3} readOnly />
                            </div>
                            <div className="w-px self-stretch bg-gradient-to-tr from-transparent via-neutral-500 to-transparent opacity-20 dark:opacity-100"></div>
                            <div className="flex items-center space-x-4">
                                <AgeTag age={18} plus={true} />
                                <p className="text-md">2024</p>
                            </div>
                            {isSeries(content) && (
                                <div className="flex h-full items-center space-x-3">
                                    <div className="w-px self-stretch bg-gradient-to-tr from-transparent via-neutral-500 to-transparent opacity-20 dark:opacity-100"></div>
                                    <div className="flex items-center space-x-4">
                                        <p className="text-md">
                                            {calculateNumSeasons(
                                                content.seasons
                                            )}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="mx-16 flex h-72 items-center justify-center">
                            <p
                                style={{
                                    overflow: 'hidden',
                                    display: '-webkit-box',
                                    WebkitBoxOrient: 'vertical',
                                    WebkitLineClamp: 10,
                                }}
                                className="text-md text-balance text-center"
                            >
                                {content.overview}
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <Button
                                variant="default"
                                size="lg"
                                className="text-md"
                            >
                                <div className="flex flex-col">
                                    <div className="flex flex-col space-y-0">
                                        <div className="flex space-x-1">
                                            <div className="flex w-full items-center">
                                                <Image
                                                    src="/play.png"
                                                    width={12}
                                                    height={15}
                                                    alt="Play button"
                                                />
                                            </div>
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
                            <Button
                                variant="secondary"
                                size="lg"
                                className="text-md"
                            >
                                Informações
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}

export default Showcase
