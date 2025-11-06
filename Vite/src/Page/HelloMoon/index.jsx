import React, { useState} from "react";

const HelloMoon = () => {
    // let hello = 'hai kamu (child dalam child)'
    const [hello, setHello] = useState('hai kamu (child dalam child)')
    const [JanganKlik, setJanganKlik] = useState('')
    const handleClick = () => {
        alert("di klik")
        setHello("selamat malam (child dalam child)--> sudah di klik")
        setJanganKlik("terlanjur di klik")
    }
    return (
        <>
            <div className="text-[50] bg-red-200 m-10 p-10 font-serif text-center flex flex-col gap-4 items-center">
                {hello}
                <button className="rounded-l-sm border border-gray-200 px-3 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-none disabled:pointer-events-auto disabled:opacity-50" onClick={handleClick}>
                    click me
                </button>
                {JanganKlik}
            </div>
        </>
    )
}

export default HelloMoon;