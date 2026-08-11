import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./home/Home";
import Admin from "./admin/Admin";
import Details from "./album/Details";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/albums/:id" element={<Details />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
