import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginStatus } from '../../App'

const AdminLogin = () => {
    const [details, setDetails] = useState({ email: '', password: '' })
    const [login, setLogin] = useContext(loginStatus)
    const [error, setError] = useState(null)
    const navigate = useNavigate()
    const changeData = (e) => {
        // console.log(e.target.value);
        setDetails({ ...details, [e.target.name]: e.target.value })
    }
    const submitHandler = (e) => {
        e.preventDefault();

        console.log(details);
        const { email, password } = details

        if (email === 'admin@luxe.com' && password === 'admin') {
            setLogin(true)
            navigate('/dashboard')
        }
        else {
            setError('Invalid Details')
        }

    }
    return (
        <div className=' text-center container p-5'>
            <div className='col-lg-6 shadow p-5 mx-auto'>
                <h2>Admin Login</h2>
                <form onSubmit={submitHandler}>
                    {error && <p className='p-2 text-bg-danger'>{error}</p>}
                    <input type='email' name='email' onChange={changeData} placeholder='Email Address' className='form-control mb-3' />
                    <input type='password' name='password' onChange={changeData} placeholder='Password' className='form-control mb-3' />
                    <input type='submit' className='form-control mb-3' />
                </form>
            </div>
        </div>
    )
}

export default AdminLogin