import React from "react";
import HomePage from "./Pages/HomePage"
import AnimeDetailPage from "./Pages/AnimeDetailPage";
import Navbar from "./Components/Navbar";
import { tvController } from "tvcontroller-javascript";
import { Routes, Route } from "react-router-dom";
import AnimeWatchPage from "./Pages/AnimeWatchPage"
import AuthPage from './Pages/AuthPage'

class App extends React.Component{

  componentDidMount(){
    tvController().init();
  }
  //daw tug awd qwe
  render(){
    return(
      <> 
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/Anime/:id" element={<AnimeDetailPage/>}/>
        <Route path="/Anime/watch/" element={<AnimeWatchPage/>}/>
        <Route path="/Auth/:metod" element={<AuthPage/>}/>
      </Routes>
      </>
    )
  }

}

export default App