import React from "react";
import HomePage from "./Pages/HomePage"
import { tvController } from "tvcontroller-javascript";

class App extends React.Component{

  componentDidMount(){
    tvController().init();
  }

  render(){
    return(
      <HomePage/>
    )
  }

}

export default App