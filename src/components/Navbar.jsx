import React from 'react';
import { NavLink } from 'react-router';


const Navbar = () => {
    

    return (
        <div className='navbar justify-between container mx-auto py-4'>
            <div ><h1 className='text-2xl font-bold'>Book Vibe</h1></div>
            <div className='flex gap-4'>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/listedbooks">Listed Books</NavLink>
                <NavLink to="/pagestoread">Pages to Read</NavLink>
            </div>
            <div className='flex gap-4'>
                <button className='btn'>Sign in </button>
                <button className='btn'>Sign up</button>
            </div>
        </div>
    );
};

export default Navbar;