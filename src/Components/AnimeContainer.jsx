import React from "react";

class AnimeContainer extends React.Component {
    constructor(props) {
        super(props);
        this.myList = new Array(5);
    }

    render() {
        return (
            <div className="text-2xl text-white ml-5 mt-8 font-bold">
                {this.props.name}
                <div className="mt-5 space-y-5">
                    {this.myList.map((_, index) => (
                        <div key={index} className="w-55 h-80 bg-white rounded-2xl">
                            ahdwghsdhgw
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

export default AnimeContainer;
