import { Link, Route, Routes } from "react-router-dom"
import Authorization from "./Authorization"
import Tariffs from "./Tariffs"
import Login from "./components/Login"
import Registration from "./components/registration"


function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Authorization />} />
                <Route path="/Login" element={<Login />} />
                <Route path="/Tariffs" element={<Tariffs />} />
                <Route path="/Tariffs/Registration" element={<Registration />} />
            </Routes>
        </>
    )
}

export default App
