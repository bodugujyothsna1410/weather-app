import React, {useState} from 'react';
import {useAuth} from './auth';
import {useNavigate} from 'react-router-dom';

function Login(){
	const [user,setUser] = useState('');
	const navigate = useNavigate();
	const auth = useAuth();
	
	const login = (user)=>{
		auth.login(user);
		navigate('/profile');
	}
	return(
	<div>
	<h1>This is Login Page</h1>
	Enter user name : <input type = "text" value={user} onChange={(event)=> setUser(event.target.value)} /><br/><br/>
	<button onClick={()=> login(user)}>Login</button>
	</div>
	
	)
}
export default Login;