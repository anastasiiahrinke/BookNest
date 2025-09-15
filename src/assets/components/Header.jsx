import react from 'react';

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import Home from '../pages/Home';
import About from '../pages/About';
import MyLibrary from '../pages/MyLibrary';
import Profile from '../pages/Profile';

const Header = () => {
  return (
    <>
        <div className="text-center py-2">
            <h1 className="text-4xl font-bold text-center py-7">BookNest</h1>
            <hr className="border-t-1  w-1/2 mx-auto" />
        </div>
        <Router>
            <nav>
                <ul className="flex justify-center space-x-35 text-2xl">
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/about">About</Link>
                    </li>
                    <li>
                        <Link to="/mylibrary">My Library</Link>
                    </li>
                    <li>
                        <Link to="/profile">Profile</Link>
                    </li>
                </ul>
            </nav>
            <Routes>
                <Route path='/' element={<Home/>} />
                <Route path='/about' element={<About/>} />
                <Route path='/services' element={<Profile/>}/>
                <Route path='/mylibrary' element={<MyLibrary/>}/>
            </Routes>
        </Router>
    </>
  )
}

export default Header;