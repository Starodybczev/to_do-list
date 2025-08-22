import React from 'react'

export default function Header() {
  return (
    <header className='header'>
        <h1>List App</h1>
        <nav>
            <ul className='menu'>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
            </ul>
        </nav>
    </header>
  )
}
