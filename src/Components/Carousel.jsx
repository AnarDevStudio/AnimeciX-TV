import React from "react";
import { IoMdPlay } from "react-icons/io";
import { TbInfoCircleFilled } from "react-icons/tb";

class Carousel extends React.Component{
    render(){
        return(
            <div>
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
                    <button className="flex w-40 mr-3 justify-center items-center p-3 rounded-md text-white bg-[#E74FA3]"><IoMdPlay className="mr-2"/>Simdi Izle</button>
                    <button className="flex w-35 justify-center items-center p-3 rounded-md text-white bg-[#0E0F0C]"><TbInfoCircleFilled className="mr-2"/>Detaylar</button>
                </div>
            </div>
        )
    }
}

export default Carousel
