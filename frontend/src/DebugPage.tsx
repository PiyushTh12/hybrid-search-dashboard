import { useState } from "react";

export default function DebugPage() {
  const [query, setQuery] = useState("");
  const [rawResponse, setRawResponse] = useState<any>(null);

  const handleDebug = async () => {
    const res = await fetch(`http://127.0.0.1:8000/search?query=${query}`);
    const data = await res.json();
    setRawResponse(data);
  };

  return (
    <div>
      <h2>Debug</h2>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Enter query for raw response"
      />
      <button onClick={handleDebug}>Fetch Raw Response</button>
      <pre>{rawResponse ? JSON.stringify(rawResponse, null, 2) : "No response yet"}</pre>
    </div>
  );
}
