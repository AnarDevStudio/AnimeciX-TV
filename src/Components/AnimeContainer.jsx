import React from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { TiStar } from "react-icons/ti";
import { playAudioFade, playAudioOpen } from "../SoundManager"
import AnimeDetail from "./AnimeDetail";

class AnimeContainer extends React.Component {
    constructor(props) {
        super(props);
        this.scrollRef = React.createRef(); 
        this.state = {
            animeList: [],
            loading: true,
            openedId: null
        }
        window.openAnime = this.openAnime;
        window.closeAnime = this.closeAnime;
        window.scrollLeftAnime = this.scrollLeft;
        window.scrollRightAnime = this.scrollRight;
    }

    scrollLeft = () => {
        this.scrollRef.current.scrollBy({ left: -500, behavior: 'smooth' });
    }

    scrollRight = () => {
        this.scrollRef.current.scrollBy({ left: 500, behavior: 'smooth' });
    }

    openAnime = (id) => {
        this.setState({ openedId: id });
    }

    closeAnime = () => {
        this.setState({ openedId: null });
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
                    <div tv-focus="true" tv-enter="scrollLeftAnime()" tabIndex={0} className="cursor-pointer p-3 rounded-full bg-[#121212] outline-none focus:bg-[#E74FA3] transition-all">
                        <IoIosArrowBack/>
                    </div>
                    <div tv-focus="true" tv-enter="scrollRightAnime()" tabIndex={0} className="cursor-pointer p-3 rounded-full bg-[#121212] ml-2 outline-none focus:bg-[#E74FA3] transition-all">
                        <IoIosArrowForward/>
                    </div>
                </div>
                <div ref={this.scrollRef} className="mt-5 flex items-center overflow-x-hidden scroll-smooth p-5 -m-5">
                    {this.state.animeList.map((index) => (
                        <div tv-focused="playAudioFade()" tv-enter={`openAnime(${index.mal_id})`} tv-focus="true" tabIndex={0} key={index.mal_id} className={`transition-all duration-500 ${this.state.openedId === index.mal_id ? "fixed inset-0 z-[999] bg-black" : "relative min-w-60 h-90 bg-white rounded-2xl mr-5 overflow-hidden outline-none focus:scale-110 focus:z-50 focus:ring-4 focus:ring-[#E74FA3]"}`}>
                            <AnimeDetail open={this.state.openedId === index.mal_id} anime={index} onClose={this.closeAnime}/>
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
