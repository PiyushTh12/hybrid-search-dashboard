import { useState } from "react";

export default function EvalPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [groundTruth, setGroundTruth] = useState<string>("Hybrid search combines BM25 and embeddings.");
  const [score, setScore] = useState<number | null>(null);

  const handleEval = async () => {
    const res = await fetch(`http://127.0.0.1:8000/search?query=${query}`);
    const data = await res.json();
    setResults(data.results);

    // Simple evaluation: check if groundTruth appears in top results
    const match = data.results.some((r: any) => r.text.includes(groundTruth));
    setScore(match ? 1 : 0);
  };

  return (
    <div>
      <h2>Evaluation</h2>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Enter evaluation query"
      />
      <button onClick={handleEval}>Run Evaluation</button>
      <p>Ground Truth: {groundTruth}</p>
      <p>Score: {score !== null ? score : "Not evaluated yet"}</p>
      <ul>
        {results.map(r => (
          <li key={r.doc_id}>{r.text} (score: {r.score})</li>
        ))}
      </ul>
    </div>
  );
}
