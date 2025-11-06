import { useState,useEffect } from "react"
import axios from "axios";

const RestAPI = () => { 
    const [users, setUsers] = useState([]);
    useEffect(() => { 
        axios
        .get('http://localhost:3000/profile')
        .then((res) => setUsers(res.data));
    }, []);
    return (
        <>
            {users.map(({name, id}) => (
                <div key={id} className="bg-green-700 m-5 p-5 rounded-2xl font-serif text-white text-center">
                    <div>{name}</div>
                </div>
            ))}
        </>
    )
}

export default RestAPI