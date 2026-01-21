import React, { useContext } from 'react'
import { userData } from './MainComp'

const Comp3 = () => {
    const [count, setCount] = useContext(userData)
    return (
        <div>
            <h2>Counter : {count} </h2>
            <button onClick={() => setCount(count + 1)}>Add</button>
            <p>Comp3</p>
        </div>
    )
}

export default Comp3