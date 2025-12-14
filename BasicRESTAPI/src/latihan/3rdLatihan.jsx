import { useState } from "react";

function App() {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [writer, setWriter] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async(e) => {
        e.preventDefault();

        setLoading(true);
        setSuccess(false);

        fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            title: title,
            body: body,
            userId: 1,
        }),
        })
        .then((res) => res.json())
        .then((data) => {
            console.log(data);
            setLoading(false);
            setSuccess(true);
            setTitle("");
            setBody("");
            setWriter("");
        })
        .catch((error) => {
        // 3. Jangan lupa handle error
        console.error("Error:", error);
        setLoading(false);
        setSuccess(false);
        });
    };


    return (
        <div className="p-4 max-w-md mx-auto">
        <h1 className="text-xl font-bold mb-4">Tambah Post</h1>

        <form onSubmit={handleSubmit}>
            <input
            className="border p-2 w-full mb-3"
            placeholder="Judul"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
            className="border p-2 w-full mb-3"
            placeholder="Isi"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            />

            <input
            className="border p-2 w-full mb-3"
            placeholder="Penulis"
            value={writer}
            onChange={(e) => setWriter(e.target.value)}
            />

            <button className="bg-green-500 text-white px-4 py-2 rounded" disabled={loading}>
            {loading ? "Mengirim..." : "Kirim"}
            </button>
        </form>
        {loading && <p className="text-blue-600 mt-3">Sedang mengirim...</p>}
        {success && <p className="text-green-600 mt-3">Berhasil dikirim!</p> }
        </div>
    );
}

export default App;
