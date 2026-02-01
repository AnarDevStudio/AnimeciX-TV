import React from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { TiStar } from "react-icons/ti";
import { playAudioFade, playAudioOpen } from "../SoundManager"

class AnimeContainer extends React.Component {
    constructor(props) {
        super(props);
        this.scrollRef = React.createRef(); 
        this.state = {
            animeList: [],
            loading: true
        }
    }

    scrollLeft = () => {
        this.scrollRef.current.scrollBy({ left: -500, behavior: 'smooth' });
    }

    scrollRight = () => {
        this.scrollRef.current.scrollBy({ left: 500, behavior: 'smooth' });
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

    render() {
        return (
            <div className="text-2xl text-white ml-5 mt-30 font-bold">
                <p className="absolute">{this.props.name}</p>  
                <div className="justify-end w-auto flex mr-5">
                    <div 
                        tv-focus="true" tv-enter="this.scrollLeft()" tabIndex={0} className="cursor-pointer p-3 rounded-full bg-[#121212] outline-none focus:bg-[#E74FA3] transition-all">
                        <IoIosArrowBack/>
                    </div>
                    <div 
                        tv-focus="true" tv-enter="this.scrollRight()" tabIndex={0} className="cursor-pointer p-3 rounded-full bg-[#121212] ml-2 outline-none focus:bg-[#E74FA3] transition-all">
                        <IoIosArrowForward/>
                    </div>
                </div>
                
                <div ref={this.scrollRef} className="mt-5 flex items-center overflow-x-hidden scroll-smooth p-5 -m-5">
                    {this.state.animeList.map((index) => (
                        <div tv-focused="playAudioFade()" tv-enter="playAudioOpen()" tv-focus="true" tabIndex={0} key={index.mal_id} className="relative min-w-60 h-90 bg-white rounded-2xl mr-5 overflow-hidden outline-none transition-all duration-300 focus:scale-110 focus:z-50 focus:ring-4 focus:ring-[#E74FA3]">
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