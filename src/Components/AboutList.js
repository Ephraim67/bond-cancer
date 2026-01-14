import React from 'react';
import { NavLink } from 'react-router-dom';

const AboutList = () => {
  return (
    <div style={{ background: '#FAF9F6' }}>
      <div className='abtlist'>

        <NavLink
          to='/what-we-do'
          className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
        >
          <p>What we do</p>
        </NavLink>

        <NavLink
          to='/working'
          className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
        >
          <p>Working with us</p>
        </NavLink>

        <NavLink
          to='/contact'
          className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
        >
          <p>Contact us</p>
        </NavLink>

        <NavLink
          to='/meet-the-team'
          className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
        >
          <p>Meet the team</p>
        </NavLink>

        <NavLink
          to='/news'
          className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
        >
          <p>News</p>
        </NavLink>

        <NavLink
          to='/privacy'
          className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
        >
          <p>Our Privacy</p>
        </NavLink>

        <NavLink
          to='/partners'
          className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
        >
          <p>Partners</p>
        </NavLink>

      </div>
    </div>
  );
};

export default AboutList;
