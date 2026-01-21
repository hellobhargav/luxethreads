import axios from 'axios'
import React, { useEffect, useState } from 'react'

const ViewProducts = () => {
    const [products, setProducts] = useState([])
    const [product, setProduct] = useState({})
    const [error, setError] = useState('')
    useEffect(() => {
        axios.get(`http://localhost:5000/products`)
            .then((res) => setProducts(res.data))
            .catch((err) => {
                setError(err.message)
                console.log(err)
            })
    })
    const deleteProduct = (pid) => {
        axios.delete(`http://localhost:5000/products/${pid}`)
            .then(() => alert('Product Deleted'))
            .catch((err) => console.log(err))
    }

    const getOneRecord = (pid) => {
        axios.get(`http://localhost:5000/products/${pid}`)
            .then((res) => setProduct(res.data))
            .catch((err) => console.log(err))
    }
    const changeProduct = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value })
    }
    const submitHandler = (e) => {
        e.preventDefault()
        axios.put(`http://localhost:5000/products/${product.id}`, product)
            .then(() => alert('Product Updated'))
            .catch((err) => console.log(err))
    }
    return (
        <div className=' container p-5'>
            <h2>Products : {products.length}</h2>
            <table className=' table table-bordered'>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Material</th>
                        <th>Description</th>
                        <th>Action</th>
                    </tr>
                    {error && <tr ><td className='p-5 w-100 text-bg-danger' colSpan={6}>{error}</td></tr>}
                </thead>

                <tbody>

                    {
                        products.map((product, index) => {
                            return (
                                <tr key={index}>
                                    <td>{product.name}</td>
                                    <td>{product.category}</td>
                                    <td>{product.price}</td>
                                    <td>{product.material}</td>
                                    <td>{product.description}</td>
                                    <td>
                                        <button data-bs-target='#update' data-bs-toggle='modal' className='btn btn-primary me-3' onClick={() => getOneRecord(product.id)}>Edit</button>
                                        <button className='btn btn-danger' onClick={() => deleteProduct(product.id)}>Delete</button>
                                    </td>
                                </tr>
                            )
                        })
                    }
                </tbody>

            </table>
            <div className='modal fade ' id='update'>
                <div className='modal-dialog'>
                    <div className='modal-content'>
                        <div className='modal-header'>
                            <h5>Update Product </h5>
                        </div>
                        <div className='modal-body'>
                            <form onSubmit={submitHandler}>
                                <input name='name' value={product.name} onChange={changeProduct} placeholder='Product Name' className=' form-control mb-3' />
                                <input name='image' value={product.image} onChange={changeProduct} placeholder='Product Image Path' className=' form-control mb-3' />
                                <input name='category' value={product.category} onChange={changeProduct} placeholder='Product category' className=' form-control mb-3' />
                                <input type='number' name='price' value={product.price} onChange={changeProduct} placeholder='Product price' className=' form-control mb-3' />
                                <input name='color' value={product.color} onChange={changeProduct} placeholder='Product color' className=' form-control mb-3' />
                                <input name='material' value={product.material} onChange={changeProduct} placeholder='Product material' className=' form-control mb-3' />
                                <textarea name='description' value={product.description} onChange={changeProduct} placeholder='Product description' rows={5} className=' form-control mb-3' ></textarea>
                                <input type='submit' data-bs-dismiss='modal' className=' form-control mb-3' />
                            </form>
                        </div>
                        <div className='modal-footer'></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ViewProducts