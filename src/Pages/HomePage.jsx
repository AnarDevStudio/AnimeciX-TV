import React from "react";
import Navbar from "../Components/Navbar";
import Carousel from "../Components/Carousel"
import AnimeContainer from "../Components/AnimeContainer"

class HomePage extends React.Component{
    render(){
        return(
            <div>
                <Navbar/>
                <Carousel/>
                <AnimeContainer name="Popiler Animeler" />
                <AnimeContainer name="Yeni Cixanlar" />
            </div>  
        )
    }
}

export default HomePage