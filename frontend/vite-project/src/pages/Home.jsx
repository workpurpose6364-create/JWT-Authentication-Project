function Home() {

    const logout = () => {

        localStorage.removeItem('token')
        window.location = '/login'
    }

    return (

        <div className="card">

            <h1>Welcome 🎉</h1>

            <p>
                JWT Authentication Project
            </p>

            <br />

            <p>
                Login Successfully Completed
            </p>

            <br />

            <button onClick={logout}>
                Logout
            </button>

        </div>
    )
}

export default Home 