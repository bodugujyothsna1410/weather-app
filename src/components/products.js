import React from 'react';
import {NavLink, Outlet} from 'react-router-dom';

function Products(){
	return(
	<div>
	<h1>This is Products Page</h1>
	<NavLink to="/products/featured-products"> Featured Products </NavLink> | <NavLink to="/products/new-products"> New products </NavLink>
	<Outlet></Outlet>
	</div>
	)
}
export default Products;