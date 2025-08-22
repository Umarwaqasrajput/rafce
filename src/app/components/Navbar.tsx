import React from 'react'
import Link from 'next/link';
const Navbar = () => {
  return (
    <div className='flex bg-green-300 tex -blue-p-5 justify-between '>
        <Link href="/">Home page</Link>
        <Link href="about/">About</Link>
        <Link href="contact/">Contact-us</Link>
    </div>
  )
}

export default Navbar
