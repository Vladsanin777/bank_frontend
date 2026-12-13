import {
    useLoginContext,
} from "#entry/LoginContext"


function Login() {
    const LoginPage = useLoginContext()

    return (
        <>
            <LoginPage />
        </>
    )
}

export default Login
