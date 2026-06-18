import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Signup() {

    const navigate = useNavigate()

    const [data, setData] = useState({
        username: '',
        email: '',
        password: ''
    })
    const submit = async () => {

    try {

        const res = await axios.post(
            'https://jwt-authentication-project-production.up.railway.app/api/signup',
            data
        )

        console.log(res.data)
 
        localStorage.setItem(
            'email',
            data.email
        )

        alert('OTP Sent')

        navigate('/otp')

    }

    catch (error) {

        console.log(error)
        console.log(error.response)
        console.log(error.response?.data)

        alert('Error')
    }
}

    // const submit = async () => {

    //     try {

    //         await axios.post(
    //             'http://localhost:8000/api/signup',
    //             data
    //         )

    //         localStorage.setItem(
    //             'email',
    //             data.email
    //         )

    //         alert('OTP Sent')

    //         navigate('/otp')

    //     }

    //     catch {

    //         alert('Error')
    //     }
    // }

    return (

        <div className="card">

            <h1>Create Account</h1>

            <input
                placeholder="Username"
                onChange={(e) =>
                    setData({
                        ...data,
                        username: e.target.value
                    })
                }
            />

            <input
                placeholder="Email"
                onChange={(e) =>
                    setData({
                        ...data,
                        email: e.target.value
                    })
                }
            />

            <input
                type="password"
                placeholder="Password"
                onChange={(e) =>
                    setData({
                        ...data,
                        password: e.target.value
                    })
                }
            />

            <button
                onClick={submit}
            >
                Signup
            </button>

        </div>
    )
}

export default Signup