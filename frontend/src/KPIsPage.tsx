import { useEffect, useState } from "react";

export default function KPIsPage() {
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/metrics")
      .then(res => res.json())
      .then(data => setMetrics(data));
  }, []);

  return (
    <div>
      <h2>KPI Dashboard</h2>
      <pre>{metrics ? JSON.stringify(metrics, null, 2) : "Loading..."}</pre>
    </div>
  );
}
