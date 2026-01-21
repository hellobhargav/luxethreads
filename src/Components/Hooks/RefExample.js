import React, { useEffect, useRef } from 'react'

const RefExample = () => {
    const qty = useRef();
    const increment = () => {
        qty.current.value++
    }
    useEffect(() => {
        alert('rendered')
    })
    return (
        <div className=' container p-5'>
            <h2>RefExample</h2>
            <input placeholder='No Of Items' ref={qty} />
            <button onClick={increment}>+</button>
        </div>
    )
}

export default RefExample