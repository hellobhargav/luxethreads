import axios from 'axios'
import React, { useState } from 'react'

const AddProduct = () => {
    const [product, setProduct] = useState({ name: '', category: '', price: '', color: '', material: '', description: '', image: '' })
    const changeProduct = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value })
    }
    const submitHandler = (e) => {
        e.preventDefault()
        console.log(product);
        axios.post(`http://localhost:5000/products`, product)
            .then(() => alert('New Product Added'))
            .catch((err) => {
                console.log(err);
            })
    }
    return (
        <div className=' container p-5'>
            <div className='col-lg-6 text-center shadow mx-auto p-5'>
                <h2>Add Product</h2>
                <form onSubmit={submitHandler}>
                    <input name='name' onChange={changeProduct} placeholder='Product Name' className=' form-control mb-3' />
                    <input name='image' onChange={changeProduct} placeholder='Product Image Path' className=' form-control mb-3' />
                    <input name='category' onChange={changeProduct} placeholder='Product category' className=' form-control mb-3' />
                    <input type='number' name='price' onChange={changeProduct} placeholder='Product price' className=' form-control mb-3' />
                    <input name='color' onChange={changeProduct} placeholder='Product color' className=' form-control mb-3' />
                    <input name='material' onChange={changeProduct} placeholder='Product material' className=' form-control mb-3' />
                    <textarea name='description' onChange={changeProduct} placeholder='Product description' rows={5} className=' form-control mb-3' ></textarea>
                    <input type='submit' className=' form-control mb-3' />
                </form>
            </div>
        </div>
    )
}

export default AddProduct