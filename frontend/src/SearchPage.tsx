import { useState } from "react";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);

  const handleSearch = async () => {
    const res = await fetch(`http://127.0.0.1:8000/search?query=${query}`);
    const data = await res.json();
    setResults(data.results);
  };

  return (
    <div>
      <h2>Search</h2>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Enter search query"
      />
      <button onClick={handleSearch}>Search</button>
      <ul>
        {results.map(r => (
          <li key={r.doc_id}>{r.title} (score: {r.score})</li>
        ))}
      </ul>
    </div>
  );
}
