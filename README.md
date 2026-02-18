## Coalition Builder Platform

Prototype full-stack web application to design structured multi-stakeholder coalitions for development sector projects.

### Tech stack

- **Frontend**: React, Vite, Tailwind CSS, React Flow
- **Backend**: Node.js, Express
- **AI**: Claude API via `@anthropic-ai/sdk`

### Project structure

- `backend/`
  - `server.js` – Express app entrypoint
  - `routes/analyzeProject.js` – `POST /analyze-project` endpoint
  - `utils/claudeService.js` – Claude prompt + API integration
  - `.env.example` – sample environment config
- `frontend/`
  - `index.html`, `vite.config.mts`
  - `src/App.jsx` – overall layout & state
  - `src/components/ProjectForm.jsx` – project submission form
  - `src/components/ResultsDashboard.jsx` – analysis results cards
  - `src/components/CoalitionGraph.jsx` – coalition network using React Flow

### Backend setup (development)

1. Open a terminal in `backend`:

   ```bash
   cd backend
   npm install
   ```

2. Create `.env`:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set:

   ```bash
   CLAUDE_API_KEY=your-real-claude-api-key
   # optional overrides
   CLAUDE_MODEL=claude-3-5-sonnet-20240620
   PORT=5000
   ```

3. Run the backend:

   ```bash
   npm run dev
   # or
   npm start
   ```

   The API will be available at `http://localhost:5000`, with `POST /analyze-project`.

### Frontend setup (development)

1. Open another terminal in `frontend`:

   ```bash
   cd frontend
   npm install
   ```

2. Run the dev server:

   ```bash
   npm run dev
   ```

3. Open the URL shown in the terminal (typically `http://localhost:5173`).

The frontend is configured to call the backend via `VITE_API_BASE_URL` (see `.env.example`). By default it points to `http://localhost:5000`.

### Usage flow

1. Fill in the **Project Submission** form with:
   - Project Title
   - Location
   - Sector
   - Problem Description
   - Target Beneficiaries
   - Budget
   - Timeline
   - Required Expertise
   - Expected Impact
   - Constraints
2. Click **Analyze Coalition Design**.
3. The backend injects the data into a structured Claude prompt and requests a JSON coalition design.
4. The **Results Dashboard** shows:
   - Project Needs Analysis
   - Partner Categories
   - Coalition Structure
   - Risks & Mitigation
   - Implementation Workflow
5. The **Coalition Network** visualisation shows core actors (Funder, Lead NGO, Technical Partner, Research Institution, Monitoring Agency) and their relationships via React Flow.

### Production / deployment

#### 1. Build frontend

From `frontend`:

```bash
npm run build
```

This produces a static bundle in `dist/` suitable for Vercel or any static host.

#### 2. Deploy backend (e.g. Render / Railway)

1. Push the repository to GitHub.
2. Create a new **Web Service** on Render (or service on Railway) pointing to the `backend` folder.
3. Configure:
   - **Build command**: `npm install`
   - **Start command**: `npm start`
4. Add environment variables from `.env.example`:
   - `CLAUDE_API_KEY`
   - `CLAUDE_MODEL` (optional override)
   - `PORT` (Render usually provides its own; let it override)
   - `NODE_ENV=production`
   - `CLIENT_ORIGIN=https://your-frontend-domain.vercel.app`

#### 3. Deploy frontend (e.g. Vercel)

1. Create a new Vercel project pointing to the `frontend` folder.
2. Set **Framework** to Vite / React.
3. Environment variable:

   ```bash
   VITE_API_BASE_URL=https://your-backend-service.onrender.com
   ```

4. Vercel will run `npm install` and `npm run build` automatically.

#### 4. Local & deployment summary

1. **Install dependencies**
   - `cd backend && npm install`
   - `cd ../frontend && npm install`
2. **Run locally**
   - `cd backend && npm run dev`
   - `cd frontend && npm run dev`
3. **Build frontend**
   - `cd frontend && npm run build`
4. **Deploy backend (Render/Railway)**
   - Point service to `backend/`, set env vars, use `npm start`.
5. **Deploy frontend (Vercel)**
   - Point project to `frontend/`, set `VITE_API_BASE_URL` to the backend URL.
6. **Connect environment variables**
   - Backend: Claude key/model, `CLIENT_ORIGIN`.
   - Frontend: `VITE_API_BASE_URL` pointing to the deployed backend.

