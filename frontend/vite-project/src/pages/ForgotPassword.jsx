import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function ForgotPassword() {

    const navigate = useNavigate()

    const [email, setEmail] =
        useState('')

    const sendOtp = async () => {

        try {

            await axios.post(
                'https://jwt-authentication-project-production.up.railway.app/api/forgotpassword',
                { email }
            )

            alert('OTP Sent')

            localStorage.setItem(
                'resetEmail',
                email
            )

            navigate('/reset')

        }
        catch {

            alert('Error')
        }
    }

    return (

        <div className="card">

            <h1>Forgot Password</h1>

            <input
                type="email"
                placeholder="Enter Email"
                onChange={(e) =>
                    setEmail(e.target.value)
                }
            />

            <button onClick={sendOtp}>
                Send OTP
            </button>

        </div>
    )
}

export default ForgotPassword