import React from 'react';
import {useParams} from 'react-router-dom';

function UserDetails(){
	const {userId} = useParams();
	return(
	<div>
	<h1>This is User Details Page Of {userId}</h1>
	</div>
	)
}
export default UserDetails;