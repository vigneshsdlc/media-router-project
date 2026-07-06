import React from 'react'
import { Link } from 'react-router-dom'

const Missing = () => {
    return (
        <main className="Page">
            <div className="card center">

                <h1 className="error-code">404</h1>

                <h2>Page Not Found</h2>

                <p>
                    Sorry, the page you are looking for does not exist.
                </p>

                <Link to="/" className="home-btn">
                    Go to Home
                </Link>

            </div>
        </main>
    )
}

export default Missing