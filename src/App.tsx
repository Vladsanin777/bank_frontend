import { Link, Route, Routes } from "react-router-dom"
import Authorization from "./Authorization"
import Tariffs from "./Tariffs"
import Vxo from "./vxo"
function App() {
    return (<>



<Routes>
<Route path="/" element={<Authorization />} />
<Route path="/vxo" element={<Vxo />} />
<Route path="/tariffs" element={<Tariffs />} />
</Routes>



 </> )}
 export default App