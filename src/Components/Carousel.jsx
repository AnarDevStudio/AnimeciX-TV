import React from "react";
import { IoMdPlay } from "react-icons/io";
import { TbInfoCircleFilled } from "react-icons/tb";
import {playAudioOpen, playAudioFade} from "../SoundManager"

class Carousel extends React.Component{
    render(){
        return(
            <div>
                <img className="absolute top-0 z-[-10] drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] [mask-image:linear-gradient(to_bottom,black_10%,transparent_100%)]" src="https://occ-0-8407-2219.1.nflxso.net/dnm/api/v6/6AYY37jfdO6hpXcMjf9Yu5cnmO0/AAAABSSdSBMo_cJuIznPoxW1gKQlmrcuEYUmsLqHLZ5mCjS0Df5TEGvvMxh_DqUL0F7X1aDUEBDiYYPct6-OWD54Fsy-zBhzXK7Pd0F0.jpg?r=e24"  alt="" />                
                <div className="text-white mt-30 ml-5">
                    <div className="bg-[#E74FA3] w-25 rounded-2xl text-center font-bold">
                        Yeni Sezon 
                    </div>
                    <p className="font-extrabold text-5xl mt-4">Frieren Yolculugun Sonunda</p>
                    <div className="w-130 mt-4">
                        Büyülü bir dünyada geçen Fieren, genç bir kahramanın hem kendi gücünü keşfetmesini hem de karanlık güçlere karşı verdiği mücadeleyi konu alır. Macera, dostluk ve sürpriz dolu savaş sahneleriyle izleyiciyi ekran başına kilitleyen bir anime serisidir.
                    </div>
                </div>
                <div className="mt-4 ml-5 flex">
                    <button tv-focus="true" tv-focused="playAudioFade()" className="flex outline-0 focus:scale-110 transition-all w-40 mr-3 justify-center items-center p-3 rounded-md text-white bg-[#E74FA3]"><IoMdPlay className="mr-2"/>Simdi Izle</button>
                    <button tv-focus="true" tv-focused="playAudioFade()" className="flex outline-0  focus:scale-110 transition-all  w-35 justify-center items-center p-3 rounded-md text-white bg-[#0E0F0C]"><TbInfoCircleFilled className="mr-2"/>Detaylar</button>
                </div>
            </div>
        )
    }
}

export default Carousel
