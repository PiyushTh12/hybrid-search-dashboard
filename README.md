Hybrid Search Dashboard

A Hybrid Search Dashboard that combines semantic search (vector embeddings) and keyword-based search (BM25) to provide more accurate and relevant search results.

This project demonstrates how modern AI-powered search systems combine traditional information retrieval with semantic understanding to improve search quality. Hybrid search merges lexical and vector search results using ranking strategies like Reciprocal Rank Fusion (RRF).

Features

Hybrid Search combining BM25 (keyword search) and semantic embeddings

Multiple ranking modes:

BM25 – traditional lexical search

Semantic Search – embedding-based vector similarity

Hybrid Fusion – combination of both methods

Interactive web dashboard to run search queries

Fast backend API built using FastAPI

Efficient vector search using HNSW indexing

Real-time search result visualization

Tech Stack

Backend

Python

FastAPI

Search Engine

Vespa / Vector Search Engine

BM25 ranking

Dense vector embeddings

Machine Learning

Sentence Transformers

all-MiniLM-L6-v2 embedding model

Infrastructure

Docker

REST APIs

Frontend

HTML

CSS

JavaScript

Project Architecture
User Query
    │
    ▼
Frontend Dashboard
    │
    ▼
FastAPI Backend
    │
    ├── BM25 Keyword Search
    │
    ├── Semantic Vector Search
    │
    ▼
Hybrid Ranking (RRF)
    │
    ▼
Search Results
Folder Structure
hybrid-search-dashboard
│
├── bm25.py              # BM25 ranking implementation
├── hybrid.py            # Hybrid search configuration
├── feed.py              # Data ingestion pipeline
├── ui.py                # FastAPI UI backend
│
├── templates/           # HTML templates
├── static/              # CSS and JS files
│
└── vespa_app_hybrid/    # Vespa search engine configuration
Installation

Clone the repository

git clone https://github.com/PiyushTh12/hybrid-search-dashboard.git
cd hybrid-search-dashboard

Install dependencies

pip install -r requirements.txt
Run the Search Engine

Start the Vespa container and ingest data

python feed.py

This will:

Deploy the search engine

Generate embeddings

Index documents into the search system.

Run the Dashboard

Start the FastAPI server

uvicorn ui:app --reload

Open in browser

http://localhost:8000
Search Modes
Mode	Description
BM25	Traditional keyword-based search
Semantic	Vector embedding similarity search
Hybrid	Combines lexical + semantic ranking
Example Use Cases

AI-powered document search

Knowledge base retrieval

Semantic search systems

RAG (Retrieval Augmented Generation)

Enterprise search dashboards

Future Improvements

Add query suggestion

Implement result reranking using LLMs

Add real-time analytics dashboard

Support large-scale distributed search
