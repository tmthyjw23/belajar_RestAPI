import React, { useState } from "react";
import SayHallo from "./HelloWorld";
import RestAPI from "./restAPI";
// tipe data props adalah object
const Page = ({ text= "Hello World (Parent)" }) => {
    const [handleClick, setHandleClick] = useState(() => alert("Hello from Page"));
    
    return (
        <>
            <div className="text-[50] bg-gray-500 m-10 p-10 font-serif text-center">
                {text}
            <SayHallo text="Ini comp 1" handleClick={handleClick} /> 
            <SayHallo text="Ini comp 2" handleClick={handleClick} /> 
            <button className="rounded-l-sm border border-gray-200 px-3 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-none disabled:pointer-events-auto disabled:opacity-50" onClick={handleClick}>
                    click me
            </button>
            </div>
            <div className="text-[50] bg-gray-500 m-10 p-10 font-serif text-center">
                <h1>Rest API</h1>
                <RestAPI />
            </div>

        </>
    )
}

export default Page;