import { useState, useEffect } from 'react';

function App() {
    const [name, setName] = useState('hai');

    useEffect(() => {
        console.log('Component mounted');
    }, []);

    return (
        <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-5xl font-bold mb-4">{name}</h1>
        <button 
            onClick={() => setName('Timothy')}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded hover:cursor-pointer"
        >
            ganti nama
        </button>
        <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 mt-4"
        />

        </div>
    );
}

export default App;