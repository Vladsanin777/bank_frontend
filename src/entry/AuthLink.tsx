import {
    Link,
} from "react-router-dom"


function AuthLink({
    pathname,
    search,
    children,
}) {
    return (
        <Link
            className="auth"
            to={{
                pathname: pathname,
                search: search,
            }}
            rel="noopener noreferrer"
        >
            {children}
        </Link>  
    )
}

export default AuthLink
