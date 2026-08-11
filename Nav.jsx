import React from 'react'

function Nav() {
  return (
    <nav className="navbar">
        <h2>Monday Market</h2>
        <div className="links">
            <a href="#">Home</a>
            <a href="#">Products</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
        </div>
        <button className="btn">Login</button>
    </nav>
  )
}

export default Nav
