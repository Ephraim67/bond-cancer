import React, {useState} from 'react'
import logo from '../Assets/logo.png';
import { IoMdNotificationsOutline } from "react-icons/io";
import { Link } from 'react-router-dom';
import { CiGlobe } from "react-icons/ci";
import { LuUserRound } from "react-icons/lu";
import { CiSearch } from "react-icons/ci";
import { FaBars, FaTimes } from "react-icons/fa"; 

const Header = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className='heading'>
      <header>
        <img src={logo} alt='logo'/>

        <div
          className="menu-icons"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            color: "#fff",
            fontSize: "1.1rem",
            cursor: "pointer",
          }}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

         <div className={menuOpen ? "nav-links active" : "nav-links"}>
          
          
        
          <ul>
            <li>
              <Link to='/'>Home</Link>
            </li>

            <li>
              <Link to='/about'>About Us</Link>
            </li>

            <li>
              <Link to='/Fundraise'>Fundraise</Link>
            </li>

            <li>
              <Link to='/'>Resources</Link>
            </li>

          </ul>

          <div className='heading-end'>
          <Link to='/'>
            <div>
              <IoMdNotificationsOutline className='h-icon'/>
            </div>
          </Link>

          <Link to='/'>
            <div>
              <CiGlobe className='h-icon'/>
            </div>
          </Link>


          <Link to='/signup'>
            <div>
              <LuUserRound className='h-icon'/>
            </div>
          </Link>

          <Link to='/'>
            <div>
              <CiSearch className='h-icon'/>
            </div>
          </Link>

          <Link to='/'>
            <button>Donate</button>
          </Link>
          
        </div>

        </div> 

        
      </header>
      
    </div>
  )
}

export default Header