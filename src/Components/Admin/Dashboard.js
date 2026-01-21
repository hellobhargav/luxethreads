import React, { useContext, useEffect } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { loginStatus } from '../../App'

const Dashboard = () => {
    const [login, setLogin] = useContext(loginStatus)
    const navigate = useNavigate()

    useEffect(() => {
        if (!login) {
            navigate('/admin')
        }
    }, [login])

    return (
        <section className='container-fluid'>
            <div className='row'>
                <aside className='col-lg-3'>
                    <Link to={''}>
                        <h2 className='btn'>Admin Dashboard</h2>
                    </Link>

                    <Link to={`/dashboard/addproduct`}>
                        <button>Add Product</button>
                    </Link>
                    <Link to={`viewproducts`}>
                        <button>View Products</button>
                    </Link>
                    <button>Add Review</button>
                    <button>Add Reviews</button>
                    <button>View Orders</button>
                    <button onClick={() => setLogin(false)}>Logout</button>
                </aside>
                <div className='col-lg-9'>
                    <Outlet />
                </div>
            </div>
        </section>
    )
}

export default Dashboard