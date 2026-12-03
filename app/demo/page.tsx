'use client'

const name = "Will"
const info = <h2>Isto é JSX = HTML com JS {name}</h2>

export default function demoPage() {

    return (
        <>
        <h1> Demo Page </h1>
        {info}
        <p>Pagina feita pelo {name}</p>

        </>
    )
}