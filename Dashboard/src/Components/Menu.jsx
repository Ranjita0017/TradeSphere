import React from "react";
import { useState } from "react";
import {Link} from 'react-router-dom';

 function Menu() {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropDown, setIsProfileDropDown] = useState(false);

  const handleMenuClick = (index) =>{
    setSelectedMenu(index);
  }

  const handleProfileClick = (value)=>{
    setIsProfileDropDown(!isProfileDropDown);
  }

    const menuClass = "menu";
    const activeMenuClass = "menu selected" ;
  

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link style={{textDecoration:"none"}} to="/" onClick={handleMenuClick}>
              <p className={selectedMenu==0? activeMenuClass : menuClass}>Dashboard</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/orders" onClick={handleMenuClick}>
              <p className={selectedMenu==1? activeMenuClass : menuClass}>Orders</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/holdings" onClick={handleMenuClick}>
              <p className={selectedMenu==2? activeMenuClass : menuClass}>holdings</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/positions" onClick={handleMenuClick}>
              <p className={selectedMenu==3? activeMenuClass : menuClass}>positions</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/funds" onClick={handleMenuClick}>
              <p className={selectedMenu==4? activeMenuClass : menuClass}>funds</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/apps" onClick={handleMenuClick}>
              <p className={selectedMenu==5? activeMenuClass : menuClass}>apps</p>
            </Link>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;