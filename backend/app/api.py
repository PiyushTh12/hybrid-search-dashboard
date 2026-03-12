import time
import json
import numpy as np
import faiss
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from rank_bm25 import BM25Okapi
from sentence_transformers import SentenceTransformer

app = FastAPI(title="Hybrid Search API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Load documents ---
with open("backend/data/docs.json") as f:
    docs = json.load(f)
corpus = [d["text"] for d in docs]

# --- BM25 setup ---
bm25 = BM25Okapi([doc.split() for doc in corpus])

# --- Embedding model + FAISS setup ---
model = SentenceTransformer("sentence-transformers/paraphrase-MiniLM-L3-v2")  # lighter model
embeddings = model.encode(corpus)
index = faiss.IndexFlatL2(embeddings.shape[1])
index.add(np.array(embeddings))

# --- Metrics tracking ---
metrics_data = {"requests": 0, "avg_latency_ms": 0.0, "queries": []}

@app.get("/health")
def health():
    return {"status": "ok", "version": "1.0.0"}

@app.get("/search")
def search(query: str, top_k: int = 5, alpha: float = 0.5):
    start = time.time()
    metrics_data["requests"] += 1
    metrics_data["queries"].append(query)

    # BM25 scores
    bm25_scores = bm25.get_scores(query.split())

    # Embedding scores
    q_emb = model.encode([query])
    D, I = index.search(np.array(q_emb), top_k)
    emb_scores = np.zeros(len(corpus))
    for rank, idx in enumerate(I[0]):
        emb_scores[idx] = 1 - D[0][rank]  # convert distance to similarity

    # Hybrid scoring
    scores = alpha * bm25_scores + (1 - alpha) * emb_scores
    ranked = np.argsort(scores)[::-1][:top_k]

    results = [{"doc_id": docs[i]["id"], "text": docs[i]["text"], "score": float(scores[i])} for i in ranked]

    latency = (time.time() - start) * 1000
    metrics_data["avg_latency_ms"] = (
        (metrics_data["avg_latency_ms"] * (metrics_data["requests"] - 1) + latency)
        / metrics_data["requests"]
    )

    return {"query": query, "results": results, "latency_ms": latency}

@app.get("/metrics")
def metrics():
    return metrics_data
