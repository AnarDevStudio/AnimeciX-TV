import React from "react";
import VideoPlayer from "../Components/VideoPlayer";

class AnimeDetailPage extends React.Component{
    render(){
        return(
            <div>
                <VideoPlayer videoURL="https://akumaryu-2.asia/file/tau-video/702be7d4-3de4-45d2-b5f3-cd0c300cf897.mp4"/>
            </div>
        )
    }
}

export default AnimeDetailPage;