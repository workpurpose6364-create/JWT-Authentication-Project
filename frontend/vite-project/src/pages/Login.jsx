import { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

function Login() {

    const navigate = useNavigate()

    const [email, setEmail] =
        useState('')

    const [password, setPassword] =
        useState('')

    const login = async () => {

        try {

            const res =
                await axios.post(
                    'https://jwt-authentication-project-production.up.railway.app/api/login',
                    {
                        email,
                        password
                    }
                )

            if (res.data.token) {

                localStorage.setItem(
                    'token',
                    res.data.token
                )

                navigate('/home')
            }

        }

        catch {

            alert('Login Failed')
        }
    }

    return (

        <div className="card">

            <h1>Login</h1>

            <input
                placeholder="Email"
                onChange={(e) =>
                    setEmail(e.target.value)
                }
            />

            <input
                type="password"
                placeholder="Password"
                onChange={(e) =>
                    setPassword(e.target.value)
                }
            />

            <button
                onClick={login}
            >
                Login
            </button>

            <br />
            <br />

            <Link to="/forgot">
                Forgot Password?
            </Link>

        </div>
    )
}

export default Login