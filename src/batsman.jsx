import { useState } from "react"

export default function EidEvent() {
    const [salami,setSalami] = useState(0)
 
 
    const handleUncles =() => {
    const taka = salami + 1000
    setSalami(taka)
    }
    const handleBros =() => {
    const taka = salami + 500
    setSalami(taka)
    }
    const handleSeniors =() => {
    const taka = salami + 100
    setSalami(taka)
    }

    return(
        <div>
            <p>Amar salami:{salami}</p>
            <button onClick={handleUncles}>uncles</button>
            <button onClick={handleBros}>Bros</button>
            <button onClick={handleSeniors}>wos</button>
        </div>
    )
}
