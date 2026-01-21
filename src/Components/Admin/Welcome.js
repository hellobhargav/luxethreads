import React from 'react'
import useCallApi from './CallApi'

const Welcome = () => {
    const products = useCallApi(`products`)
    const reviews = useCallApi(`reviews`)
    const orders = useCallApi(`orders`)
    return (
        <div className=' container p-5 text-center'>
            <h1>Welcome to Admin Dashboard</h1>
            <div className='row'>
                <div className='col-lg-4'>
                    <div className='card'>
                        <div className='card-body'>
                            <h1>{products.length}+</h1>
                            <p>Products</p>
                        </div>
                    </div>
                </div>
                <div className='col-lg-4'>
                    <div className='card'>
                        <div className='card-body'>
                            <h1>{orders.length}+</h1>
                            <p>Orders</p>
                        </div>
                    </div>
                </div>
                <div className='col-lg-4'>
                    <div className='card'>
                        <div className='card-body'>
                            <h1>{reviews.length}+</h1>
                            <p>Reviews</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Welcome