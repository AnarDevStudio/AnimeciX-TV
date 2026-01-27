import React from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { TiStar } from "react-icons/ti";

class AnimeContainer extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            animeList: [],
            loading: true
        }

    }

    componentDidMount(){
        fetch("https://api.jikan.moe/v4/top/anime")
        .then(res => res.json())
        .then(data => {
            this.setState({
                animeList: data.data,
                loading: false
            })
        })
    }
#E24EA0
    render() {
        return (
            <div className="text-2xl text-white ml-5 mt-30 font-bold">
                <p className="absolute">{this.props.name}</p>  
                <div className="justify-end w-auto flex mr-5">
                    <div className="p-3 rounded-full bg-[#121212]">
                        <IoIosArrowBack/>
                    </div>
                    <div className="p-3 rounded-full bg-[#121212] ml-2">
                        <IoIosArrowForward/>
                    </div>
                </div>
                <div className="mt-5 flex items-center overflow-auto">
                    {this.state.animeList.map((index) => (
                        <div key={index.mal_id} className="relative min-w-60 h-90 bg-white rounded-2xl mr-5 overflow-hidden">
                            <img src={index.images.jpg.image_url} className="h-full w-full object-cover rounded-2xl" />

                            <div className="absolute text-[15px] flex items-center top-2 right-2 z-20 bg-black/60 p-1 rounded-md">
                                <TiStar color="yellow" size={20} />
                                {index.score}
                            </div>
                            </div>

                    ))}
                </div>
            </div>
        );
    }
}

export default AnimeContainer;
