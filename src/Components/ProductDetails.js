import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import SendEnquiry from './SendEnquiry'

const ProductDetails = () => {
    const { id } = useParams()
    const [product, setProduct] = useState({})
    useEffect(() => {
        axios.get(`http://localhost:5000/products/${id}`)
            .then((res) => setProduct(res.data))
            .catch((err) => console.log(err))
    })
    return (
        <div className=' container p-5'>
            <div className='row'>
                <div className='col-lg-6'>
                    <h2>{product.name}</h2>
                    <p>{product.price}/- Only</p>
                    <p>100% {product.material}</p>
                    <p>{product.description}</p>
                    <Link to={`/order/${product.id}`}>
                        <button className='btn btn-primary'>Order Now</button>
                    </Link>
                    <Link>
                        <button>Add Review</button>
                    </Link>
                </div>
                <div className='col-lg-6'>
                    <img src={product.image} className='w-50' />
                </div>
                <p>View reviews based on products id</p>
            </div>
        </div>
    )
}

export default ProductDetails