import React from 'react';
import {Routes, Route} from 'react-router-dom';
import NavBar from './navbar';
import Home from './home';
//import About from './about';
import Products from './products';
import FeaturedProducts from './featuredproducts';
import NewProducts from './newproducts';
import Login from './login';
import Profile from './profile';
import {AuthProvider} from './auth';
import OrderSummary from './ordersummary';
import Users from './users';
import Admin from './admin';
import UserDetails from './userdetails';

const LazyAbout = React.lazy(()=> {return import('./about')});

function MainMenu(){
	return(
	<div>
	<AuthProvider>
	<NavBar></NavBar>
	<Routes>
	<Route path="/" element={<Home></Home>}></Route>
	{/*<Route path="/about" element={<About></About>}></Route>*/}
	<Route path="/about" element={
		<React.Suspense>
		<LazyAbout></LazyAbout>
		</React.Suspense>
	}></Route>
	<Route path="/products" element={<Products></Products>}>
	<Route path="" index element={<FeaturedProducts></FeaturedProducts>}></Route>
	<Route path="featured-products" element={<FeaturedProducts></FeaturedProducts>}></Route>
	<Route path="new-products" element={<NewProducts></NewProducts>}></Route>
	</Route>
	<Route path="/login" element={<Login></Login>}></Route>
	<Route path="/profile" element={<Profile></Profile>}></Route>
	<Route path ="/order-summary" element={<OrderSummary></OrderSummary>}></Route>
	<Route path="/users" element={<Users></Users>}>
	<Route path="admin" element={<Admin></Admin>}></Route>
	<Route path="user-details/:userId" element={<UserDetails></UserDetails>}></Route>
	</Route>
	</Routes>
	</AuthProvider>
	</div>
	)
}
export default MainMenu;