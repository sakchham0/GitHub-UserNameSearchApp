import { useState } from "react";
import "../styles/components.css";

function SearchBar ({onSearch}){

    const [query, setQuery] = useState("");

    const handleChange = (e) => {
        setQuery(e.target.value);

    }
   
    const handleSubmit = (e) =>{

        e.preventDefault();

       const trimmedQuery = query.trim();
       onSearch(trimmedQuery);

        if(query.trim() !== ""){
            setQuery("");
        }
        
    }

    return (
        <>
        <form onSubmit={handleSubmit}>
        <input 
        placeholder="Search User"
        type="text"
        value={query}
        onChange={handleChange}
        ></input>
        </form>
        
        
        </>
    )

}

export default SearchBar;