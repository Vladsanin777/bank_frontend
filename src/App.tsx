import { Link, Route, Routes } from "react-router-dom"
import Authorization from "./Authorization"

import Vxo from "./vxo"
function App() {
    return (<>



<Routes>
<Route path="/" element={<Authorization />} />
<Route path="/vxo" element={<Vxo />} />

</Routes>



 </> )}
 export default App