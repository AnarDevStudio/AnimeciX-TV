import React from "react";
import { IoMdPlay } from "react-icons/io";
import { TbInfoCircleFilled } from "react-icons/tb";

class AnimeDetailPage extends React.Component{
    render(){
        return(
            <>
            <img className="absolute top-0 z-[-10] drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] [mask-image:linear-gradient(to_bottom,black_10%,transparent_100%)]" src="https://occ-0-8407-2219.1.nflxso.net/dnm/api/v6/6AYY37jfdO6hpXcMjf9Yu5cnmO0/AAAABSSdSBMo_cJuIznPoxW1gKQlmrcuEYUmsLqHLZ5mCjS0Df5TEGvvMxh_DqUL0F7X1aDUEBDiYYPct6-OWD54Fsy-zBhzXK7Pd0F0.jpg?r=e24"  alt="" />                
            <div className="text-white mt-10 ml-10 select-none">
                <div>
                    <div>
                       <div className="text-[#E74FA3] border border-[#E74FA3] w-25 rounded-2xl text-center font-bold"> Tv-Series </div> 
                    </div>
                    <div>
                       <div className="font-bold mt-5 text-8xl">AnimeName</div> 
                       <div className="font-bold text-5xl mt-5 text-gray-600">木漏れ日</div>
                    </div>
                    <div className="flex mt-5">
                        <div className="border-white/10 border bg-white/5 mr-3 p-1 w-25 rounded-2xl text-center font-bold text-[13px]">Cyberpunk</div>
                        <div className="border-white/10 border bg-white/5 mr-3 p-1 w-25 rounded-2xl text-center font-bold text-[13px]">Sc-Fi</div>
                        <div className="border-white/10 border bg-white/5 mr-3 p-1 w-25 rounded-2xl text-center font-bold text-[13px]">Action</div>
                    </div>
                    <div className="w-200 text-2xl mt-5 text-gray-300">
                        In a dystopic future where humanity has merged with machines, a young hacker discovers a conspiracy that threatens to rewrite reality itself. As the line between digital and physical blurs, she must decide what it truly means to be human.
                    </div>
                    <div className="mt-10 flex">
                        <button tv-focus="true" className="flex shadow-lg outline-0 focus:scale-110 transition-all w-52 mr-4 justify-center items-center px-6 py-4 rounded-xl text-lg text-white bg-[#E74FA3]">
                            <IoMdPlay className="mr-3 text-2xl"/>Simdi Izle
                        </button>
                        <button tv-focus="true" className="flex shadow-lg outline-0 focus:scale-110 transition-all w-48 justify-center items-center px-6 py-4 rounded-xl text-lg text-white bg-[#0E0F0C]">
                            <TbInfoCircleFilled className="mr-3 text-2xl"/>Detaylar
                        </button>
                    </div>
                </div>
                <div className="mt-13 w-full">
                    <p className="text-2xl font-bold ml-2">Bölümler</p>
                    <div className="flex overflow-x-auto no-scrollbar py-10 px-2 scroll-smooth">
                        {Array.from({ length: 5 }).map((_, index) => {
                            return (
                                <div 
                                    key={index}
                                    tabIndex={0} 
                                    tv-focus="true" 
                                    onFocus={(e) => e.target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })}
                                    className="h-40 shrink-0 w-72 outline-none border-[1px] border-black transition-all duration-300 focus:scale-110 focus:border-pink-500 rounded-2xl bg-white mr-6 cursor-pointer"
                                >
                                    <div className="bg-pink-600 rounded-t-2xl p-2 flex justify-between text-white font-bold">
                                        <span>EP{index + 1}</span>
                                        <span>AnimeName</span>
                                        <span>24m</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
            </>
        )
    }
}

export default AnimeDetailPage;