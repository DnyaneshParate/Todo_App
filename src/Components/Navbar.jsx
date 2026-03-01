import React from 'react'

const Navbar = () => {
  return (
    <div className='text-[#F7F8F0] flex p-4 justify-around bg-[#7AAACE]'>
      <div className='font-bold text-xl'>TODO LIST</div>
      <nav>
        <ul className='flex gap-5'>
            <li className='cursor-pointer hover:underline font-semibold'>Home</li>
            <li className='cursor-pointer hover:underline font-semibold'>About</li>
            <li className='cursor-pointer hover:underline font-semibold'>Contact</li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
