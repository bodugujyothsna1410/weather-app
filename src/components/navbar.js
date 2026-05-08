import React from 'react';
import {NavLink} from 'react-router-dom';

function NavBar(){
	return(
	<div>
	<NavLink to="/"> Home </NavLink> | <NavLink to="/about"> About </NavLink> | <NavLink to="/products"> Products </NavLink> | <NavLink to="/login"> Login </NavLink> | <NavLink to="/profile"> Profile </NavLink> | <NavLink to="/order-summary"> Order Summary </NavLink> | <NavLink to="/users"> Users </NavLink>
	</div>
	)
}
export default NavBar;