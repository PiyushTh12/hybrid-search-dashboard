# Hybrid Search Dashboard

A full‑stack dashboard for experimenting with **hybrid search** (BM25 + embeddings + FAISS).  
Includes a FastAPI backend, React/Vite frontend, evaluation tools, debugging view, and Docker Compose setup.

---

## 🚀 Features
- **Backend (FastAPI)**  
  - `/health` endpoint for status checks  
  - `/search` endpoint with hybrid search (BM25 + embeddings + FAISS)  
  - `/metrics` endpoint with dynamic tracking (requests, latency, queries)

- **Frontend (React + Vite)**  
  - Search page with query input and results  
  - KPI dashboard showing metrics  
  - Evaluation page comparing results against ground truth  
  - Debug page showing raw API responses

- **Containerization**  
  - Dockerfiles for backend and frontend  
  - `docker-compose.yml` for easy local deployment

---

## 📂 Project Structure
