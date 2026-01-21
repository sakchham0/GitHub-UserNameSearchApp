import AlbumCard from "./components/AlbumCard";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import { fetchUser } from "./api/api";
import { useState } from "react";

function App() {
 
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch= async (userName)=>{

        setLoading(true);
        setUser(null);

        try{
          const data = await fetchUser(userName);
          setUser(data);
          console.log(data);
          
        }catch(err){
          console.log(err);
          
        }
     setLoading(false);
  };

  return (
    <>
      <Navbar/>
      <SearchBar onSearch={handleSearch}/>

      { user && <AlbumCard user={user} />}
      { loading && <p>Loading...</p> }

    </>
  )
}

export default App
