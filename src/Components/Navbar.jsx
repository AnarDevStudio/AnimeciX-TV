import React from "react";
import { FaSearch, FaUser, FaUserPlus } from "react-icons/fa";
import { playAudioFade } from "../SoundManager";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Navbar() {
  const navigate = useNavigate()

    useEffect(() => {
      window.navigate = navigate;
    }, [navigate]);

  return (
    <nav className="bg-[#040404] h-20 w-full flex justify-between items-center outline-none">
      <div className="flex items-center m-3">
        <img className="h-15 w-15 mr-4 rounded-2xl" src="https://avatars.githubusercontent.com/u/111296714?s=200&v=4" alt=""/>
        <div className="font-bold text-3xl"><span className="text-white">animeci</span><span className="text-[#E74FA3]">X</span></div>
      </div>
      <ul className="text-[#818181] flex gap-5">
        <li tv-focus="true" tv-enter="navigate('/')" tv-focused="playAudioFade()" className="cursor-pointer focus:scale-110 focus:text-[#E74FA3] outline-none transition-all" tabIndex={0}>Ana Sayfa</li>
        <li tv-focus="true" tv-focused="playAudioFade()" className="cursor-pointer focus:scale-110 focus:text-[#E74FA3] outline-none transition-all" tabIndex={0}>Animeler</li>
        <li tv-focus="true" tv-focused="playAudioFade()" className="cursor-pointer focus:scale-110 focus:text-[#E74FA3] outline-none transition-all" tabIndex={0}>Turler</li>
        <li tv-focus="true" tv-focused="playAudioFade()" className="cursor-pointer focus:scale-110 focus:text-[#E74FA3] outline-none transition-all" tabIndex={0}>Popiler</li>
        <li tv-focus="true" tv-focused="playAudioFade()" className="cursor-pointer focus:scale-110 focus:text-[#E74FA3] outline-none transition-all" tabIndex={0}>Yeni Eklenen</li>
      </ul>
      <div className="flex items-center">
        <div className="bg-[#121212] flex items-center h-10 rounded-md border border-transparent focus-within:border-[#E74FA3] focus-within:ring-1 focus-within:ring-[#E74FA3]">
          <FaSearch className="text-[#514848] m-4"/><input tv-focused="playAudioFade()" tv-focus="true" className="text-[#818181] border-0 outline-0 bg-transparent" type="text" placeholder="Anime ara..."/>
        </div>
        <div className="flex m-3 items-center">
          <button tv-focus="true" tv-focused="playAudioFade()" className="bg-transparent h-8 flex items-center mr-3 font-bold rounded-md p-2 border border-[#514848] text-white focus:bg-[#E74FA3] focus:scale-105 focus:border-white outline-none transition-all"><FaUser size={15} className="mr-2"/>Giris Yap</button>
          <button tv-focus="true" tv-focused="playAudioFade()" className="bg-[#E74FA3] h-9 flex items-center mr-3 font-bold rounded-md p-2 border border-[#514848] text-white focus:scale-110 focus:ring-2 focus:ring-white outline-none transition-all"><FaUserPlus className="mr-2"/>Kayit Ol</button>
        </div>
      </div>
    </nav>
  );
}