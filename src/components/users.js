import React from 'react';
import {NavLink, Outlet} from 'react-router-dom';
function Users(){
	return(
	<div>
	<h1>This is Users Page</h1>
	<NavLink to="/users/admin"> Admin </NavLink>  | <NavLink to ="/users/user-details/44"> User Details </NavLink>
	<Outlet></Outlet>
	</div>
	)
}
export default Users;