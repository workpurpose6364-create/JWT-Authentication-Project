import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function ResetPassword() {

    const navigate = useNavigate()

    const [otp, setOtp] =
        useState('')

    const [password, setPassword] =
        useState('')

    const resetPassword = async () => {

        const email =
            localStorage.getItem(
                'resetEmail'
            )

        try {

            await axios.post(
                'https://jwt-authentication-project-production.up.railway.app/api/resetpassword',
                {
                    email,
                    otp,
                    newPassword: password
                }
            )

            alert(
                'Password Updated'
            )

            navigate('/login')
        }

        catch {

            alert('Invalid OTP')
        }
    }

    return (

        <div className="card">

            <h1>Reset Password</h1>

            <input
                placeholder="OTP"
                onChange={(e) =>
                    setOtp(e.target.value)
                }
            />

            <input
                type="password"
                placeholder="New Password"
                onChange={(e) =>
                    setPassword(e.target.value)
                }
            />

            <button
                onClick={resetPassword}
            >
                Reset Password
            </button>

        </div>
    )
}

export default ResetPassword