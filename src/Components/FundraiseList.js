import React from 'react'
import { NavLink } from 'react-router-dom';

const FundraiseList = () => {
  return (
    <div style={{ background: '#FAF9F6' }}>
          <div className='abtlist'>
    
            <NavLink
              to='/organize'
              className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
            >
              <p>Organize an event</p>
            </NavLink>
    
            <NavLink
              to='/find-event'
              className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
            >
              <p>Find an event</p>
            </NavLink>
    
            <NavLink
              to='/online-community'
              className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
            >
              <p>Online Community</p>
            </NavLink>
    
            <NavLink
              to='/'
              className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
            >
              <p>Ways to Fundraise</p>
            </NavLink>
    
    
          </div>
        </div>
  )
}

export default FundraiseList
