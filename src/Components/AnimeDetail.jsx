import React from "react";

class AnimeDetail extends React.Component {
    render() {
        if(!this.props.open) return null;
        const { anime } = this.props;
        return (
            <div className="absolute inset-0 z-50 flex items-center p-10 text-white">
                <img src={anime.images.jpg.image_url} className="w-80 rounded-2xl"/>
                <div className="ml-10 max-w-xl">
                    <h1 className="text-4xl font-bold">{anime.title}</h1>
                    <p className="mt-4 text-lg">{anime.synopsis}</p>
                    <div tv-focus="true" tv-enter="closeAnime()" tabIndex={0} className="mt-6 inline-block cursor-pointer px-6 py-2 bg-white text-black rounded-xl">
                        CLOSE
                    </div>
                </div>
            </div>
        );
    }
}

export default AnimeDetail;
