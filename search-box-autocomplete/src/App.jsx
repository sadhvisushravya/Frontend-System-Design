import { useState, useEffect } from 'react';
import './style.css'

function App() {

  const [results, setResults] = useState([]);
  const [input, setInput] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [cache, setCache] = useState({});
  const [unavailable, setUnavailable] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    //debounce
    let ignore = false;
    async function fetchData() {
      setLoading(true);
      setError(false);
      try {
        if(cache[input]) {
          setUnavailable(cache[input].length === 0);
          setResults(cache[input]);
          setLoading(false);
          return;
        }
        const data = await fetch(`https://dummyjson.com/products/search?q=${input}`);
        const json = await data.json();

        if(!ignore) {
          const filtered = json?.products.filter((p) => p?.title.toLowerCase().includes(input.toLowerCase()));
          if(filtered.length === 0) {
            setUnavailable(true);
          }
          setResults(filtered);
          setCache((prev) => ({...prev, [input] : filtered}));
          
          
        }
      } catch(error) {
        if(!ignore) {
          console.error('Search failed');
          setError(true);
        }
      } finally {
        if(!ignore) {
          setLoading(false);
        }
      }
    }
    const timer = setTimeout(fetchData, 300);
    return () => {
      clearTimeout(timer);
      ignore = true;
    }
  }, [input])

  return (
    <div className='App'>
      <h1>New Search Box</h1>
      <div>
        <input 
          type='text'
          className='search-box'
          placeholder='Search here'
          onChange={(e) => {
            setInput(e.target.value)
            setUnavailable(false)
          }}
          onFocus={() => setShowResults(true)}
          onBlur={() => setShowResults(false)}
        />
        {loading && <div>Loading!!!!!!!!!!!!!!!!!!!!!!!!</div>}
        {!loading && showResults && !unavailable && <div className='result-container'>
          {results.map((r) => <span key={r.id} className='result'>{r.title}</span>)}
        </div>}
        {unavailable && <div>
          No results available
          </div>}
        {error && <div>
          Errrrrrrrrrrrrrrrrrrrrr!!!
          </div>}
      </div>
      

    </div>
  )
}

export default App
