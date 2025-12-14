import { useState, useEffect } from 'react';

function App() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        // Set the document title when the component mounts
        document.title = 'DarkModern Counter';
    }, []);

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-slate-900 p-4">
            <div className="w-full max-w-md rounded-2xl bg-slate-800 p-8 shadow-2xl ring-1 ring-white/10">
                <h1 className="text-center text-5xl font-bold text-cyan-400">
                    Count: {count}
                </h1>
                <div className="mt-8 flex justify-center gap-4">
                    <button
                        onClick={() => setCount(count - 1)}
                        className="rounded-lg bg-red-600 px-6 py-3 text-xl font-semibold text-white transition-all duration-300 ease-in-out hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-500/50"
                    >
                        -
                    </button>
                    <button
                        onClick={() => setCount(count + 1)}
                        className="rounded-lg bg-green-600 px-6 py-3 text-xl font-semibold text-white transition-all duration-300 ease-in-out hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-500/50"
                    >
                        +
                    </button>
                </div>
            </div>
            <footer className="mt-8 text-center text-slate-400">
                <p>A simple counter with a dark, modern theme.</p>
            </footer>
        </main>
    );
}

export default App;