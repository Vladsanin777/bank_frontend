import {
    Route,
    Routes
} from "react-router-dom"

import Entry from "#entry"
import Login from "#login"
import Rates from "#rates"
import Registration from "#reg"
import Authorization from "#auth"


function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={
                    <>
                        <Entry>
                            <Login />
                        </Entry>
                    </>
                } />

                <Route path="/login" element={
                    <>
                        <Entry>
                            <Login />
                        </Entry>
                    </>
                } />

                <Route path="/rates" element={
                    <>
                        <Entry>
                            <Rates />
                        </Entry>
                    </>
                } />

                <Route path="/registration" element={
                    <>
                        <Entry>
                            <Registration />
                        </Entry>
                    </>
                } />
            </Routes>
        </>
    )
}

export default App
