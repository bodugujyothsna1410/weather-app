import React from 'react';
import {useAuth} from './auth';
import {useNavigate} from 'react-router-dom';

function Profile(){
	const navigate = useNavigate();
	const auth = useAuth();
	const logout = ()=> {
		auth.logout();
		navigate("/");
	}
	return(
	<div>
	<h1>This is Profile Page Of {auth.user} </h1>
	<button onClick={()=> logout()}>Logout</button>
	</div>	
	
	)
}
export default Profile;