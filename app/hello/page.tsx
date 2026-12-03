'use client'
export default function helloPage() {

    const name = "Will"

    return (
        <>
            <h1> Hello Page </h1>
            <p>Viva o React</p>
            <button
                className="bg-green-500 p-2"
                onClick={()=>alert("Viva " + name)}
            >Saudar</button>
          
        </>
    )
}