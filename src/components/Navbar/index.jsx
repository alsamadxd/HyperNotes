import React from 'react'
import logo from '../../assets/logo.png'

const Navbar = () => {
  return (
    <header className="flex bg-black items-center py-3">
      <div className="w-15 h-15">
        <img src={logo} alt="logo" className="w-full h-full" />
      </div>
      <h1 className='text-4xl font-bold text-gray-100'>HyperNotes</h1>
    </header>
  );
}

export default Navbar;