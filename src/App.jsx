import React from "react";
import HomePage from "./Pages/HomePage"
import AnimeDetailPage from "./Pages/AnimeDetailPage";
import Navbar from "./Components/Navbar";
import { tvController } from "tvcontroller-javascript";
import { Routes, Route } from "react-router-dom";

class App extends React.Component{

  componentDidMount(){
    tvController().init();
  }

  render(){
    return(
      <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/Anime/:id" element={<AnimeDetailPage/>}/>
      </Routes>
      </>
    )
  }

}

export default App