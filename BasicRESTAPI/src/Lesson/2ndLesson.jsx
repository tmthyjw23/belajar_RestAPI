import { useEffect, useState } from "react";

function App() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then((res) => res.json())
        .then((data) => {
            setPosts(data);
            setLoading(false);
        })
        .catch((error) => {
            console.error(error);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <p className="p-4">Loading...</p>;
    }

    return (
        <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Daftar Post</h1>

        {posts.slice(0, 5).map((post) => (
            <div key={post.id} className="border p-3 mb-3 rounded">
            <h2 className="font-semibold">{post.title}</h2>
            <p className="text-sm text-gray-600">{post.body}</p>
            </div>
        ))}
        </div>
    );
}

export default App;
