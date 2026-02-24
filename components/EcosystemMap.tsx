"use client";

import { useState } from "react";

interface Node {
  id: string;
  x: number;
  y: number;
  label: string;
  description: string;
}

interface Edge {
  from: string;
  to: string;
}

const nodes: Node[] = [
  { id: "openclaw", x: 200, y: 150, label: "OpenClaw", description: "Core protocol implementation" },
  { id: "protocol", x: 400, y: 100, label: "Protocol Core", description: "Foundational layer" },
  { id: "mesh", x: 350, y: 250, label: "Mesh Network", description: "Distributed coordination" },
  { id: "coordination", x: 550, y: 180, label: "Coordination Layer", description: "Governance primitives" },
  { id: "data", x: 500, y: 320, label: "Data Substrate", description: "Storage and indexing" },
];

const edges: Edge[] = [
  { from: "openclaw", to: "protocol" },
  { from: "openclaw", to: "mesh" },
  { from: "protocol", to: "coordination" },
  { from: "mesh", to: "data" },
  { from: "coordination", to: "data" },
];

export function EcosystemMap() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  
  const hoveredNodeData = nodes.find(n => n.id === hoveredNode);
  
  return (
    <div className="relative border border-harbor-border p-8">
      <svg width="100%" height="400" viewBox="0 0 700 400" className="overflow-visible">
        {/* Edges */}
        {edges.map((edge, i) => {
          const fromNode = nodes.find(n => n.id === edge.from);
          const toNode = nodes.find(n => n.id === edge.to);
          
          if (!fromNode || !toNode) return null;
          
          return (
            <line
              key={i}
              x1={fromNode.x}
              y1={fromNode.y}
              x2={toNode.x}
              y2={toNode.y}
              stroke="rgba(242, 241, 237, 0.15)"
              strokeWidth="1"
            />
          );
        })}
        
        {/* Nodes */}
        {nodes.map((node) => (
          <g key={node.id}>
            <circle
              cx={node.x}
              cy={node.y}
              r="6"
              fill="rgba(242, 241, 237, 0.8)"
              className="cursor-pointer transition-all duration-200 hover:r-8"
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
            />
            <text
              x={node.x}
              y={node.y - 15}
              textAnchor="middle"
              fill="#F2F1ED"
              fontSize="12"
              fontFamily="sans-serif"
              className="pointer-events-none"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
      
      {/* Tooltip */}
      {hoveredNodeData && (
        <div className="absolute top-4 left-4 border border-harbor-border bg-harbor-bg p-4 max-w-xs">
          <div className="text-sm font-sans text-harbor-text mb-1">
            {hoveredNodeData.label}
          </div>
          <div className="text-xs text-harbor-text/60">
            {hoveredNodeData.description}
          </div>
        </div>
      )}
    </div>
  );
}
