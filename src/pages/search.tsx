/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";

function Search(){

    const [input, setInput] = useState<string>("");
    const [showSuggestion, setShowSuggestion] = useState<boolean>(false);
    const [results, setResults] = useState<any[]>([]);
    const [cache, setCache] = useState<Record<string, any[]>>({});

    useEffect(() => {
        const fetchData = async () => {
            if(input.trim() === "") {
                setShowSuggestion(false)
                setResults([])
                return;
            }
            if (cache[input]) {
                setResults(cache[input]);
                setShowSuggestion(true);
                return;
            }
            const response = await fetch("https://dummyjson.com/recipes/search?limit=10&q=" + input)
            const data = await  response.json();
            setResults(data?.recipes);
            setCache((prev) => ({...prev, [input]: data?.recipes}));
            setShowSuggestion(true);
        }
        const timer = setTimeout(() => fetchData(), 300)
        return () => clearTimeout(timer);
    }, [input])

    return (
        <div className="search-main-div">
            <input className="search-input" onChange={(e) => setInput(e.target.value)} value={input}/>
            {showSuggestion && 
                <div className="suggestion-container">
                    {results?.length > 0 && results.map((recipe: any, index: number) => (
                        <div className="recipe-box" key={index}>
                            <span>{recipe.name}</span>
                        </div>
                    ))}
                </div>
            }
        </div>
    )
}

export default Search;