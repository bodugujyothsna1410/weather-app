import React, { useState } from 'react';

function BasicFunctionComponentLoginLogout() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
    

      {isLoggedIn ? (
        <h2>Welcome User</h2>
      ) : (
        <h2>Please Login</h2>
      )}

      <button onClick={() => setIsLoggedIn(true)}>
        Login
      </button>

      <button onClick={() => setIsLoggedIn(false)}>
        Logout
      </button>
    </div>
  );
}

export default BasicFunctionComponentLoginLogout;