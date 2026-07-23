import Home from "./Home.js";
import { Routes, Route } from "react-router-dom"
import Counter from "./Counter.js";
// import Navbar from "./Navbar.js";
import{Add,Subtract,Multiplication,Division}from "./Math.js"
function App() {
    return (
        <>
           <Add/>
          <Subtract />
          <Multiplication />
          <Division />
            {/* <Navbar /> */}
            <Routes>
                <Route path="/Counter" element={<Counter />} />
                <Route path="/home" element={<Home />} />
                <Route path="*" element={<h1>Incorrect path</h1>} />
            </Routes>
        </>
    );
}

export default App;