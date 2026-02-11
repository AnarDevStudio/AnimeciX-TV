import React, { useEffect, useState } from "react";
import { IoMdPlay } from "react-icons/io";
import { TbInfoCircleFilled } from "react-icons/tb";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const DetailContainer = () => {
    const [anime, setAnime] = useState()
    const { id } = useParams();

    useEffect(() => {
        fetch(`https://api.jikan.moe/v4/anime/${id}`)
        .then(res => res.json())
        .then(data => {
            setAnime(data.data)
        })
    }, [id]);

    if (!anime) return <div className="text-white p-10">Yükleniyor...</div>;

    return (
        <>
            <img 
                className="absolute top-0 w-full h-[600px] object-cover z-[-10] drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] [mask-image:linear-gradient(to_bottom,black_10%,transparent_100%)]" 
                src={anime.images?.jpg?.large_image_url}  
                alt={anime.title} 
            />                
            <div className="text-white mt-10 ml-10 select-none">
                <div>
                    <div>
                       <div className="text-[#E74FA3] border border-[#E74FA3] w-25 rounded-2xl text-center font-bold"> {anime.type || "Tv-Series"} </div> 
                    </div>
                    <div>
                       <div className="font-bold mt-5 text-8xl">{anime.title}</div> 
                       <div className="font-bold text-5xl mt-5 text-gray-600">{anime.title_japanese}</div>
                    </div>
                    <div className="flex mt-5">
                        {anime.genres?.map((genre) => (
                            <div key={genre.mal_id} className="border-white/10 border bg-white/5 mr-3 p-1 px-4 rounded-2xl text-center font-bold text-[13px]">
                                {genre.name}
                            </div>
                        ))}
                    </div>
                    <div className="w-200 text-2xl mt-5 text-gray-300 line-clamp-4">
                        {anime.synopsis}
                    </div>
                    <div className="mt-10 flex">
                        <button tv-focus="true" className="flex shadow-lg outline-0 focus:scale-110 transition-all w-52 mr-4 justify-center items-center px-6 py-4 rounded-xl text-lg text-white bg-[#E74FA3]">
                            <IoMdPlay className="mr-3 text-2xl"/>Şimdi İzle
                        </button>
                        <button tv-focus="true" className="flex shadow-lg outline-0 focus:scale-110 transition-all w-48 justify-center items-center px-6 py-4 rounded-xl text-lg text-white bg-[#0E0F0C]">
                            <TbInfoCircleFilled className="mr-3 text-2xl"/>Detaylar
                        </button>
                    </div>
                </div>
                <div className="mt-13 w-full">
                    <p className="text-2xl font-bold mb-6">Sezonlar</p>
                    <div className="flex gap-3 mb-6">
                        {["Sezon 1", "Sezon 2", "Sezon 3"].map((season, index) => ( //jikan api de sezon bilgisi yoktu
                            <div key={index} tv-focus="true" tabIndex={0} className="px-4 py-1 focus:scale-110 outline-0 transition-all rounded-full bg-red-500 text-white font-semibold text-sm shadow-md">
                                {season}
                            </div>
                        ))}
                    </div>
                    <p className="text-2xl font-bold">Bölümler</p>
                    <div className="flex overflow-x-auto no-scrollbar py-10 px-2 scroll-smooth">
                        {Array.from({ length: anime.episodes || 12 }).map((_, index) => {
                            return (
                                <div 
                                    key={index}
                                    tabIndex={0} 
                                    tv-focus="true" 
                                    onFocus={(e) => e.target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })}
                                    className="h-40 shrink-0 w-72 outline-none border-[1px] border-black transition-all duration-300 focus:scale-110 focus:border-pink-500 rounded-2xl bg-[#1a1a1a] mr-6 cursor-pointer"
                                >

                                    <Link  className="bg-pink-600 rounded-t-2xl p-2 flex justify-between text-white font-bold">
                                        <span>EP{index + 1}</span>
                                        <span className="truncate ml-2 mr-2 text-[12px]">{anime.title}</span>
                                        <span className="text-[10px] flex items-center">{anime.duration?.split(" ")[0] || "24m"}</span>  
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
};
export default DetailContainer;