import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path='/movie/:id' element={<MovieDetails></MovieDetails>}></Route>
      </Routes>
    </div>
  );
}

export default App;
