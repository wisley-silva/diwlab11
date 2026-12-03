'use client'
import { useEffect, useState } from "react"

export default function contadorPage() {

    const [contagem, setContagem] = useState(10)

    useEffect(()=> alert ("vou renderizar a pagina  "), // funcao executada
                                                // quando dependencia muda
            [contagem] // dependencia

          )

      useEffect(()=> alert ("renderizei a pagina"), // funcao executada
                                                // quando dependencia muda
            [contagem] // dependencia

          )

    useEffect(()=> alert ("A contagem alterou para  " + contagem ), // funcao executada
                                                // quando dependencia muda
            [contagem] // dependencia

          )      
      
    

    return (
        <>
            <h2>Contador</h2>
            <p> {contagem} </p>
            <button
                className="bg-green-400 p-2"
                onClick= {()=> {
                    setContagem(contagem +1)
                }}
            >+1</button>

        </>
    )
}