import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex bg-red-400 justify-between items-center p-3'>
        <div className="logo">
            <span className='font-bold text-2xl'>iTask</span>
        </div>
        <ul className='flex gap-3 items-center'>
            <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
            <li className='cursor-pointer hover:font-bold w-25 flex justify-center transition-all'>Your ToDos</li>
        </ul>
    </nav>
  )
}

export default Navbar

