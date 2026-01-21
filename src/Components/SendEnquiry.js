import React, { useState } from 'react'

const SendEnquiry = () => {
    const [details, setDetails] = useState({ name: '', mobile: '', email: '' })
    const changeData = (e) => {
        // console.log(e.target.name, e.target.value);
        setDetails({ ...details, [e.target.name]: e.target.value })
    }
    const submitHandler = (e) => {
        console.log(details);
        e.preventDefault()

        const nameError = document.getElementById('nameError')

        const alphaExp = /^[a-zA-Z\s]+$/

        const { name, mobile, email } = details

        if (name === '') {
            nameError.textContent = `Name is Mandatory`
        }
        else {
            if(name.match(alphaExp)){
                nameError.textContent = ``
            }
            else{
                nameError.textContent = `Name should be contains alphabetics only`
            }
        }

    }
    return (
        <form onSubmit={submitHandler}>
            <input type='text' name='name' placeholder='Enter Name' onChange={changeData} className=' form-control mb-3' />
            <p id='nameError'></p>
            <input type='text' name='mobile' placeholder='Mobile Number' onChange={changeData} className=' form-control mb-3' />
            <input type='text' name='email' placeholder='Email Address' onChange={changeData} className=' form-control mb-3' />
            <input type='submit' className=' form-control mb-3' />
        </form>
    )
}

export default SendEnquiry