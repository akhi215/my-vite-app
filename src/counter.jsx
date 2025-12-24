import { useState } from "react";

export default function Counter() {

    const [nam,setNam] = useState(0)

    

const handleCounter = () =>{
    const count = nam + 1
     setNam(count)
}

return(
    <div>
        <p>count:{nam}</p>
        <button onClick={handleCounter}>add</button>
    </div>
)
}