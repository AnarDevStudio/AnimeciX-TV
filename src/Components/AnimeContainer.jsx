import React, { useState, useEffect, useRef } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { TiStar } from "react-icons/ti";
import { playAudioFade, playAudioOpen } from "../SoundManager";
import { useNavigate } from "react-router-dom";

const AnimeContainer = ({ name }) => {
    const [animeList, setAnimeList] = useState([]);
    const [loading, setLoading] = useState(true);
    const scrollRef = useRef(null);
    const navigate = useNavigate();

    const scrollLeft = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: -500, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: 500, behavior: 'smooth' });
        }
    };

    useEffect(() => {
        fetch("https://api.jikan.moe/v4/top/anime")
            .then((res) => res.json())
            .then((data) => {
                setAnimeList(data.data);
                setLoading(false);
            })
            .catch(err => console.error("Veri çekilemedi:", err));
    }, []);

    return (
        <div className="text-2xl text-white ml-5 mt-30 font-bold">
            <p className="absolute">{name}</p>
            
            <div className="justify-end w-auto flex mr-5">
                <div tv-focus="true" tv-enter="scrollRight()">
                    <IoIosArrowBack />
                </div>
                <div tv-focus="true" tv-enter="scrollRight()" tabIndex={0} className="cursor-pointer p-3 rounded-full bg-[#121212] ml-2 outline-none focus:bg-[#E74FA3] transition-all">
                    <IoIosArrowForward />
                </div>
            </div>

            <div ref={scrollRef} className="mt-5 flex items-center overflow-x-hidden scroll-smooth p-5 -m-5">
                {!loading && animeList.map((anime) => (
                    <div key={anime.mal_id} onClick={() => {playAudioOpen(); navigate('/Anime');}} tv-focused="playAudioOpen()" tv-enter="navigate('/Anime')" tv-focus="true" tabIndex={0} className="relative min-w-60 h-90 bg-white rounded-2xl mr-5 overflow-hidden outline-none transition-all duration-300 focus:scale-110 focus:z-50 focus:ring-4 focus:ring-[#E74FA3] cursor-pointer">
                        <img src={anime.images.jpg.image_url} className="h-full w-full object-cover rounded-2xl" alt={anime.title}/>
                        <div className="absolute text-[15px] flex items-center top-2 right-2 z-20 bg-black/60 p-1 rounded-md">
                            <TiStar color="yellow" size={20} />
                            {anime.score}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AnimeContainer;