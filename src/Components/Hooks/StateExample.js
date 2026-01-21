import React, { useEffect, useState } from 'react'

const StateExample = () => {
    const [count, setCount] = useState(0)
    useEffect(() => {
        document.title = `You Clicked ${count} times`
    })
    return (
        <div className=' container p-5'>
            <h1>Counter : {count}</h1>
            <button onClick={() => setCount(count + 1)}>Add</button>
        </div>
    )
}

export default StateExample