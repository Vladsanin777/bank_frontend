import {
    createRoot
} from "react-dom/client"

import {
    BrowserRouter
} from 'react-router-dom'

import App from "#src/App"

import 'boxicons/css/boxicons.min.css'

import '#src/style.css'


createRoot(document.getElementById("root")!).render(
    <BrowserRouter> 
        <App />
    </BrowserRouter>
)
