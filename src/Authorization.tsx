import { useState } from 'react';
import './index.css';
import'./Authorization.css';

import { Link,Route, Routes } from 'react-router-dom';
function Authorization (){
return (
<>
<h1>Nexus bank</h1>  
<nav> 
<li><Link className="bt" to="/vxo?method=phone" target="_blank">По телефону и паролю</Link>  
</li>
<li>
<Link className="bt" to="/vxo?method=card" target="_blank">
    По номеру карты и паролю
</Link>  
</li>
<li>
<Link className="bt" to="/vxo?method=qr" target="_blank">
    По Qr 
</Link>  
</li>
<li>
<Link className="bt" to="/vxo?method=login" target="_blank">
    По логину и паролю
</Link>  
</li>

</nav>

</>)}
export default Authorization