# 🗺️ City Route Pathfinder

A full-stack route optimization system implementing **Dijkstra's algorithm** to find the shortest or cheapest path between city stations.

Built with **Python + FastAPI** (backend), **React** (frontend), and **MongoDB** (database). Includes real-time graph visualization and route analytics powered by **Pandas + NumPy**.

---

## ✨ Features

- **Add / Remove Stations** — nodes in the city graph
- **Add / Remove Connections** — edges with distance (km) and cost (₹)
- **Find Optimal Route** — Dijkstra's algorithm optimized by distance or cost
- **Interactive Graph View** — force-directed canvas visualization
- **Analytics Dashboard** — avg cost, distance ranges, connectivity distribution (Pandas/NumPy)

---

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Backend | Python, FastAPI, Uvicorn |
| Algorithm | Dijkstra's Shortest Path (pure Python) |
| Database | MongoDB (via Motor async driver) |
| Analytics | Pandas, NumPy |
| Frontend | React, Vite |
| Visualization | HTML5 Canvas (force-directed graph) |
| Deployment | Render (backend), Vercel (frontend) |

---

## 📁 Project Structure

```
city-route-pathfinder/
├── backend/
│   ├── main.py                  # FastAPI app entry point
│   ├── database.py              # MongoDB connection (Motor)
│   ├── requirements.txt
│   ├── .env.example
│   ├── models/
│   │   └── schemas.py           # Pydantic models
│   ├── routes/
│   │   ├── stations.py          # CRUD for stations
│   │   ├── connections.py       # CRUD for connections
│   │   ├── pathfinder.py        # Dijkstra route endpoint
│   │   └── analytics.py        # Pandas analytics endpoint
│   └── utils/
│       ├── dijkstra.py          # Dijkstra's algorithm
│       └── analytics.py        # Pandas/NumPy analytics logic
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── main.jsx
        ├── App.jsx              # Root component + tab navigation
        ├── App.css
        ├── index.css            # Global design system
        ├── api.js               # Axios API helpers
        ├── useToast.js          # Toast notification hook
        └── components/
            ├── GraphView.jsx    # Canvas force-directed graph
            ├── StationsPanel.jsx
            ├── ConnectionsPanel.jsx
            ├── PathfinderPanel.jsx
            └── AnalyticsPanel.jsx
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+
- MongoDB (local or MongoDB Atlas free tier)

### 1. Clone

```bash
git clone https://github.com/<your-username>/city-route-pathfinder.git
cd city-route-pathfinder
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# Edit .env and set your MONGO_URI

uvicorn main:app --reload --port 8000
```

API docs available at: `http://localhost:8000/docs`

### 3. Frontend Setup

```bash
cd frontend
npm install

cp .env.example .env
# VITE_API_URL=http://localhost:8000/api  (already set)

npm run dev
```

Open `http://localhost:3000` 🎉

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/stations/` | List all stations |
| POST | `/api/stations/` | Add a station |
| DELETE | `/api/stations/{id}` | Delete a station |
| GET | `/api/connections/` | List all connections |
| POST | `/api/connections/` | Add a connection |
| DELETE | `/api/connections/{id}` | Delete a connection |
| POST | `/api/route/` | Find optimal route (Dijkstra) |
| GET | `/api/analytics/` | Network analytics (Pandas) |

### Example: Find Route

```json
POST /api/route/
{
  "start": "Central Market",
  "end": "Airport",
  "optimize_by": "cost"
}
```

Response:
```json
{
  "path": ["Central Market", "Railway Station", "Airport"],
  "total_distance_km": 18.5,
  "total_cost_inr": 45.0,
  "optimized_by": "cost",
  "stops": 3
}
```

---

## 🧮 Algorithm

**Dijkstra's algorithm** uses a min-heap (priority queue) to greedily expand the cheapest/shortest frontier first.

- Time complexity: **O((V + E) log V)**
- Supports both distance and cost as edge weights
- Graph is undirected (A↔B = B↔A)

---

## 📊 Analytics (Pandas/NumPy)

The `/api/analytics/` endpoint computes:

- Average distance and cost per connection
- Min/max distance and cost ranges
- Cost-per-km ratio
- Degree (connectivity) per station — identifies hub nodes
- Bar chart data for frontend visualization

---

## 🚀 Deployment

### Backend → Render
1. Push to GitHub
2. New Web Service → connect repo → `backend/` root
3. Build: `pip install -r requirements.txt`
4. Start: `uvicorn main:app --host 0.0.0.0 --port 10000`
5. Set env var: `MONGO_URI`

### Frontend → Vercel
1. Import repo
2. Root: `frontend/`
3. Set env var: `VITE_API_URL=https://your-render-url.onrender.com/api`

---

## 👩‍💻 Author

**Disha Mehra**  
B.Tech CSE · NIT Srinagar  
[LinkedIn](https://linkedin.com/in/disha-mehra-70835737a) · [GitHub](https://github.com/DishaMehra06)
