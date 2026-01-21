import axios from 'axios'
import React, { useState } from 'react'
import { useParams } from 'react-router-dom'

const SendOrder = () => {
    const { productId } = useParams()
    const [order, setOrder] = useState({ productId: productId, status: 'ordered' })
    const [message, setMessage] = useState(null)
    const changeData = (e) => {
        setOrder({ ...order, [e.target.name]: e.target.value })
    }
    const submitHandler = (e) => {
        e.preventDefault()
        axios.post(`http://localhost:5000/orders`, order)
            .then((res) => {
                console.log(res.data);
                setMessage('Your Order Successfully Done!')
            })
            .catch((err) => {
                setMessage(err.message)
            })
    }
    return (
        <div className=' col-lg-6 mx-auto p-5'>
            <h2 className='text-center mb-3'>One Step Closer to Order</h2>
            {message && <p className='p-5 text-center'>{message}</p>}
            {!message && <form onSubmit={submitHandler}>
                <input name='productId' onChange={changeData} disabled value={productId} className='form-control mb-3' />
                <input name='quantity' onChange={changeData} placeholder='No Of Items' className='form-control mb-3' />
                <input name='size' onChange={changeData} placeholder='Size' className='form-control mb-3' />
                <input name='name' onChange={changeData} placeholder='Enter name' className='form-control mb-3' />
                <input name='email' onChange={changeData} placeholder='Email Address' className='form-control mb-3' />
                <input name='mobile' onChange={changeData} placeholder='Mobile Number' className='form-control mb-3' />
                <input name='street' onChange={changeData} placeholder='Street Address' className='form-control mb-3' />
                <input name='city' onChange={changeData} placeholder='City' className='form-control mb-3' />
                <input name='state' onChange={changeData} placeholder='State' className='form-control mb-3' />
                <input name='pincode' onChange={changeData} placeholder='Pin Code' className='form-control mb-3' />
                <input name='status' value={order.status} disabled onChange={changeData} placeholder='Status' className='form-control mb-3' />
                <input type='submit' className='form-control mb-3' />
            </form>}
        </div>
    )
}

export default SendOrder