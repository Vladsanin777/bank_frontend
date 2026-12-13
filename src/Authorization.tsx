import {
    Link,
    Route,
    Routes
} from 'react-router-dom'
 
import'./Authorization.css'


function Authorization (){
    return (
        <>
            <div className='wrapper'>
                <h1>Nexus bank</h1>  
                <nav> 
                    <li>
                        <Link
                            className="bt"
                            to={{
                                pathname: "/Login",
                                search: "?method=phone"
                            }}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            По телефону и паролю
                        </Link>  
                    </li>
                    <li>
                        <Link
                            className="bt"
                            to={{
                                pathname: "/Login",
                                search: "?method=card"
                            }}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            По номеру карты и паролю
                        </Link>
                    </li>
                    <li>
                        <Link
                            className="bt"
                            to={{
                                pathname: "/Login",
                                search: "?method=login"
                            }}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            По логину и паролю
                        </Link>
                    </li>
                    <li>
                        <Link
                            className="bt"
                            to={{
                                pathname: "/Tariffs",
                                search: "?method=Tariffs"
                            }}
                            rel="noopener noreferrer"
                        >
                            Стать клиентом
                        </Link>
                    </li>
                </nav> 
            </div>
        </>
    )
}

export default Authorization
