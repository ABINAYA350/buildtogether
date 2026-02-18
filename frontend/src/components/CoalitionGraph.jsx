import ReactFlow, {
  Background,
  Controls,
  MiniMap,
} from "reactflow";
import "reactflow/dist/style.css";

const nodeBase = {
  sourcePosition: "right",
  targetPosition: "left",
  style: {
    borderRadius: 999,
    padding: "8px 14px",
    border: "1px solid rgb(30 64 175)",
    background:
      "radial-gradient(circle at top left, rgba(56,189,248,0.25), rgba(15,23,42,0.9))",
    color: "white",
    fontSize: 11,
  },
};

const initialNodes = [
  {
    id: "funder",
    position: { x: 50, y: 80 },
    data: { label: "Funder" },
    ...nodeBase,
  },
  {
    id: "lead-ngo",
    position: { x: 260, y: 40 },
    data: { label: "Lead NGO" },
    ...nodeBase,
  },
  {
    id: "technical",
    position: { x: 260, y: 120 },
    data: { label: "Technical Partner" },
    ...nodeBase,
  },
  {
    id: "research",
    position: { x: 470, y: 40 },
    data: { label: "Research Institution" },
    ...nodeBase,
  },
  {
    id: "monitoring",
    position: { x: 470, y: 135 },
    data: { label: "Monitoring Agency" },
    ...nodeBase,
  },
];

const initialEdges = [
  {
    id: "funder-lead",
    source: "funder",
    target: "lead-ngo",
    animated: true,
    label: "Grant / investment",
    style: { stroke: "rgb(56 189 248)" },
    labelStyle: { fill: "rgb(148 163 184)", fontSize: 10 },
  },
  {
    id: "lead-technical",
    source: "lead-ngo",
    target: "technical",
    animated: true,
    label: "Implementation partnership",
    style: { stroke: "rgb(59 130 246)" },
    labelStyle: { fill: "rgb(148 163 184)", fontSize: 10 },
  },
  {
    id: "lead-research",
    source: "lead-ngo",
    target: "research",
    label: "Evidence & learning",
    style: { stroke: "rgb(59 130 246)" },
    labelStyle: { fill: "rgb(148 163 184)", fontSize: 10 },
  },
  {
    id: "lead-monitoring",
    source: "lead-ngo",
    target: "monitoring",
    label: "Monitoring & verification",
    style: { stroke: "rgb(59 130 246)" },
    labelStyle: { fill: "rgb(148 163 184)", fontSize: 10 },
  },
  {
    id: "technical-research",
    source: "technical",
    target: "research",
    label: "Data & methods",
    style: { stroke: "rgb(37 99 235)" },
    labelStyle: { fill: "rgb(148 163 184)", fontSize: 10 },
  },
  {
    id: "monitoring-funder",
    source: "monitoring",
    target: "funder",
    label: "Reporting & assurance",
    style: { stroke: "rgb(56 189 248)" },
    labelStyle: { fill: "rgb(148 163 184)", fontSize: 10 },
  },
];

export default function CoalitionGraph() {
  return (
    <div className="h-full rounded-2xl border border-slate-800 bg-slate-900/60 p-3 md:p-4 shadow-lg shadow-slate-950/40 backdrop-blur">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wide text-slate-100">
            Coalition Network
          </p>
          <p className="text-[11px] text-slate-400">
            Stylised view of core coalition actors and relationships.
          </p>
        </div>
      </div>
      <div className="h-[260px] rounded-xl border border-slate-800 bg-slate-950/80">
        <ReactFlow
          nodes={initialNodes}
          edges={initialEdges}
          fitView
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#1e293b" gap={14} />
          <MiniMap
            nodeColor={() => "#38bdf8"}
            maskColor="rgba(15,23,42,0.9)"
          />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}

