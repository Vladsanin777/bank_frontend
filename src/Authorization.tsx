import { useState } from 'react';
import './index.css';
import'./Authorization.css';

import { Link,Route, Routes } from 'react-router-dom';
function Authorization (){
return (
<>
<div className='wrapper'>
<h1 >Nexus bank</h1>  
<nav> 
<li><Link className="bt" to={{ pathname: "/vxo", search: "?method=phone" }} target="_blank" rel="noopener noreferrer">
    По телефону и паролю
    </Link>  
</li>
<li>
<Link className="bt" to={{ pathname: "/vxo", search: "?method=card" }} target="_blank" rel="noopener noreferrer">
    По номеру карты и паролю
</Link>  
</li>
<li>
<Link className="bt" to={{ pathname: "/vxo", search: "?method=qr" }} target="_blank" rel="noopener noreferrer">
    По Qr 
</Link>  
</li>
<li>
<Link className="bt" to={{ pathname: "/vxo", search: "?method=login" }} target="_blank" rel="noopener noreferrer">
    По логину и паролю
</Link>  
</li>
<li> <Link to="/register" className="register-link">
            Создать аккаунт
</Link>
</li>

</nav>
</div>
</>)}
export default Authorization