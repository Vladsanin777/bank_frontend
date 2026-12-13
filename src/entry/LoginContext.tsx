import {
    useContext,
    useCallback,
    createContext,
} from "react"

import {
    useSearchParams,
} from "react-router-dom"

import Auth from "#auth"
import Card from "#login/Card"
import Phone from "#login/Phone"
import Email from "#login/Email"


const LoginContext = createContext(null)

function useLoginContext() {
    return useContext(LoginContext)
}

function LoginProvider({ children }) {
    const [searchParams] = useSearchParams()

    const Login = useCallback(() => {
        switch (searchParams.get('method')) {
            case "phone":
                return <Phone />
            case "card":
                return <Card />
            case "email":
                return <Email />
            default:
                return <Auth />
        }
    }, [searchParams])

    return (
        <>
            <LoginContext.Provider value={ Login }>
                {children}
            </LoginContext.Provider>
        </>
    )
}

export {
    useLoginContext,
    LoginProvider,
}

export default {
    useLoginContext,
    LoginProvider,
}
