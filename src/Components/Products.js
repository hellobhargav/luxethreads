import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Products() {
    const [products, setProducts] = useState([])
    const [category, setcategory] = useState('')
    useEffect(() => {
        axios.get(`http://localhost:5000/products`)
            .then((res => {
                if (category === '') {
                    setProducts(res.data);
                }
                else {
                    const filteredData = res.data.filter((p) => p.category === category)
                    setProducts(filteredData)
                }

            }))
            .catch((err) => {
                console.log(err);

            })
    })
    return (
        <div className="products-page">
            {/* Hero Section */}
            <section className="bg-dark text-white text-center py-5">
                <div className="container">
                    <h1 className="display-4 fw-bold">Our Collection</h1>
                    <p className="lead">Luxury Linen Wear for Men</p>
                    <div className="col-lg-4 my-3">
                        <select className="form-control" onChange={(e) => setcategory(e.target.value)}>
                            <option value={``}>All</option>
                            <option value={`Shirts`}>Shirts</option>
                            <option value={`Trouser`}>Trouser</option>
                        </select>
                    </div>
                </div>
            </section>

            {/* Product Grid */}
            <section className="py-5">
                <div className="container">
                    <div className="row g-4">
                        {products.map((product) => (
                            <div className="col-sm-6 col-md-4" key={product.id}>
                                <div className="card h-100 shadow-sm">

                                    <div className="card-body text-center">
                                        <h5 className="card-title fw-bold">{product.name}</h5>
                                        <p className="card-text text-muted"><del>{product.price * 1.5}</del> {product.price}/- Only</p>
                                        <Link to={`/productDetails/${product.id}`}>
                                            <button className="btn btn-dark w-100">
                                                View Details
                                            </button>
                                        </Link>
                                      
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
