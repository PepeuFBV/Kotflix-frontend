'use client'

import SearchBar from '@/components/core/SearchBar'
import { toast } from '@/components/ui/use-toast'
import {
    getSessionStorage,
    removeFromSessionStorage,
} from '@/services/session-storage/session-data'
import { Movie } from '@/types/movie'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useState } from 'react'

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
]

export default function Search() {
    const router = useRouter()

    const [movies, setMovies] = useState<Movie[]>([])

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

    const handleSearch = async () => {
        if (search !== '' && search !== null) {
            // fetch search results and setMovies
        }
    }

    return (
        <div className="mx-4 my-16 flex flex-col items-center justify-center space-y-2">
            <div className="mx-10 mt-4">
                <SearchBar
                    search={search}
                    setSearch={setSearch}
                    enterKey={() => handleSearch}
                    size="md"
                />
            </div>
            <div>
                {movies.map((movie) => (
                    <div key={movie.id} className="flex flex-col space-y-2">
                        <h1>{movie.title}</h1>
                        <p>{movie.overview}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
