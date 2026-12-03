'use client'

import { Ruluko } from 'next/font/google'
import useSWR from 'swr'

const fetcher = (url: string) => {
    return fetch(url)
        .then(res => res.json())
}

interface Joke {
    setup: string
}
export default function funnyPage() {

    const url = 'https://jokes.pw.deisi.ulusofona.pt/api/jokes/'
    const { data: jokes, error, isLoading } = useSWR<Joke[]>(url, fetcher)

    if(error) return <p>Ocorreu um erro</p>
    if(isLoading) return <p>Esta a carregar</p>
    if(!jokes) return <p>sem dados</p>

    return (
        <>
            <h2>Funny Jokes</h2>
            {jokes.map(jokes => <p className='bg-purple-300 p-2 m-2 rounded-2x1'>{jokes.setup}</p>)}
        </>
    )
}