'use client'

import SearchBar from '@/components/core/SearchBar'
import { toast } from '@/components/ui/use-toast'
import {
    getSessionStorage,
    removeFromSessionStorage,
} from '@/services/session-storage/session-data'
import { Movie } from '@/types/movie'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import MovieCard from '@/components/core/MovieCard'
import MovieCardHeader from '@/components/core/MovieCard/MovieCardHeader'
import MovieCardContent from '@/components/core/MovieCard/MovieCardContent'

const exampleMovies: Movie[] = [
    {
        id: 1,
        title: 'The Shawshank Redemption',
        overview:
            'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    },
    {
        id: 2,
        title: 'The Godfather',
        overview:
            'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    },
    {
        id: 3,
        title: 'The Dark Knight',
        overview:
            'When the menace known as the Joker emerges from his mysterious past, he wreaks havoc and chaos on the people of Gotham.',
    },
    {
        id: 4,
        title: 'Pulp Fiction',
        overview:
            'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    },
    {
        id: 5,
        title: "Schindler's List",
        overview:
            'In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazis.',
    },
    {
        id: 6,
        title: 'The Lord of the Rings: The Return of the King',
        overview:
            "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.",
    },
    {
        id: 7,
        title: 'Fight Club',
        overview:
            'An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.',
    },
    {
        id: 8,
        title: 'Forrest Gump',
        overview:
            'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.',
    },
    {
        id: 9,
        title: 'Inception',
        overview:
            'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    },
    {
        id: 10,
        title: 'The Matrix',
        overview:
            'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    },
    {
        id: 11,
        title: 'Goodfellas',
        overview:
            'The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito.',
    },
    {
        id: 12,
        title: 'The Silence of the Lambs',
        overview:
            'A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer, a madman who skins his victims.',
    },
    {
        id: 13,
        title: 'Saving Private Ryan',
        overview:
            'Following the Normandy Landings, a group of U.S. soldiers go behind enemy lines to retrieve a paratrooper whose brothers have been killed in action.',
    },
    {
        id: 14,
        title: 'Interstellar',
        overview:
            "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    },
    {
        id: 15,
        title: 'Gladiator',
        overview:
            'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.',
    },
    {
        id: 16,
        title: 'The Green Mile',
        overview:
            'The lives of guards on Death Row are affected by one of their charges: a black man accused of child murder and rape, yet who has a mysterious gift.',
    },
    {
        id: 17,
        title: 'Braveheart',
        overview:
            'Scottish warrior William Wallace leads his countrymen in a rebellion to free his homeland from the tyranny of King Edward I of England.',
    },
    {
        id: 18,
        title: 'The Lion King',
        overview:
            'Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.',
    },
    {
        id: 19,
        title: 'The Departed',
        overview:
            'An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang in South Boston.',
    },
    {
        id: 20,
        title: 'The Prestige',
        overview:
            'After a tragic accident, two stage magicians engage in a battle to create the ultimate illusion while sacrificing everything they have to outwit each other.',
    },
    {
        id: 21,
        title: 'Whiplash',
        overview:
            "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential.",
    },
    {
        id: 22,
        title: 'The Godfather',
        overview:
            'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    },
    {
        id: 23,
        title: 'The Dark Knight',
        overview:
            'When the menace known as the Joker emerges from his mysterious past, he wreaks havoc and chaos on the people of Gotham.',
    },
    {
        id: 24,
        title: 'Pulp Fiction',
        overview:
            'The lives of two mob hitmen, a boxer, a gangster, and his wife intertwine in four tales of violence and redemption.',
    },
    {
        id: 25,
        title: 'The Lord of the Rings: The Return of the King',
        overview:
            "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.",
    },
    {
        id: 26,
        title: 'Forrest Gump',
        overview:
            'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal, and other historical events unfold from the perspective of an Alabama man with an IQ of 75.',
    },
    {
        id: 27,
        title: 'Inception',
        overview:
            'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    },
    {
        id: 28,
        title: 'Fight Club',
        overview:
            'An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.',
    },
    {
        id: 29,
        title: 'The Matrix',
        overview:
            'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    },
    {
        id: 30,
        title: 'Goodfellas',
        overview:
            'The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito.',
    },
    {
        id: 31,
        title: 'The Silence of the Lambs',
        overview:
            'A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer, a madman who skins his victims.',
    },
    {
        id: 32,
        title: "Schindler's List",
        overview:
            'In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazis.',
    },
    {
        id: 33,
        title: 'Interstellar',
        overview:
            "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    },
]

export default function Search() {
    const router = useRouter()

    const [movies, setMovies] = useState<Movie[]>([])

    // todo: remove this debug
    useEffect(() => {
        setMovies(exampleMovies)
    }, [])

    const [search, setSearch] = useState<string>('')
    const [gotSearch, setGotSearch] = useState<boolean>(false)

    const token = getSessionStorage('token')
    const profile = getSessionStorage('profile-id')

    useEffect(() => {
        if (!token || token === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro ao entrar na conta',
            })
            // setTimeout(() => {
            //     router.push('/entrar')
            // }, 1000)
        } else if (!profile || profile === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro ao entrar no perfil',
            })
            // setTimeout(() => {
            //     router.push('/perfis')
            // }, 1000)
        }
    }, [token, profile, router])

    useEffect(() => {
        if (gotSearch === false) {
            const initialSearch = getSessionStorage('search')
            console.log('initialSearch:', initialSearch)

            if (!initialSearch) {
                console.log('No search term found in session storage')
            } else {
                setSearch(initialSearch)
                removeFromSessionStorage('search')
                console.log(
                    'Search term found in session storage:',
                    initialSearch
                )
            }
            setGotSearch(true)
        }
    }, [])

    // for constant searching
    // useEffect(() => {
    //     // trigger for searching
    //     if (search !== '') {
    //
    //     }
    // }, [search])

    // for only on enter/button click searching
    const handleSearch = async () => {
        // todo: implement loading spinner
        if (search !== '' && search !== null) {
            // fetch search results and setMovies
        }
    }

    return (
        <div className="mx-24 my-16 flex flex-col items-center justify-center space-y-24">
            <SearchBar
                search={search}
                setSearch={setSearch}
                enterKey={() => handleSearch}
                size="md"
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
                {movies.map((movie) => (
                    <Dialog key={movie.id}>
                        <DialogTrigger>
                            <MovieCard
                                movie={movie}
                                className="text-md cursor-pointer"
                            />
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>
                                    <MovieCardHeader content={movie} />
                                </DialogTitle>
                            </DialogHeader>
                            <DialogDescription>
                                <MovieCardContent content={movie} />
                            </DialogDescription>
                        </DialogContent>
                    </Dialog>
                ))}
            </div>
        </div>
    )
}
