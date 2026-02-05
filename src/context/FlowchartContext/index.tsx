"use client";
import { useContext, createContext, useState, useRef, useEffect } from "react";
import { NodeData, NodeType, NODE_TYPES } from "@/types/flowchart";
import { type Node, type Edge } from "@xyflow/react";
import useLocalStorage from "@/hooks/useLocalStorage";
import {
	DollarSignIcon,
	ShoppingCartIcon,
	ArrowUpNarrowWideIcon,
	ArrowDownNarrowWideIcon,
	SmileIcon,
} from "lucide-react";

const FlowchartContext = createContext<{
	nodeTypes: NodeType[];
	addNode: (type: NodeType) => void;
	nodes: Node[];
	setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
	edges: Edge[];
	setEdges: React.Dispatch<React.SetStateAction<Edge[]>>;
}>({
	nodeTypes: NODE_TYPES,
	addNode: () => {},
	nodes: [],
	setNodes: () => {},
	edges: [],
	setEdges: () => {},
});

export const useFlowchartContext = () => useContext(FlowchartContext);

export default function FlowchartContextProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const [nodes, setNodes] = useLocalStorage<Node[]>("nodes", []);
	const [edges, setEdges] = useLocalStorage<Edge[]>("edges", []);
	const positionsRef = useRef<{ [key: string]: { x: number; y: number } }>(
		{},
	);

	useEffect(() => {
		nodes.forEach(node => {
			positionsRef.current[node.id] = node.position;
		});
	}, [nodes]);

	const addNode = (type: NodeType) => {
		const data: NodeData = {
			title: "",
			icon: "",
			button: { label: "" },
		};
		switch (type) {
			case "SalesPage":
				data.title = "Sales Page";
				data.icon = "DollarSignIcon";
				data.button.label = "Buy Now";
				break;
			case "OrderPage":
				data.title = "Order Page";
				data.icon = "ShoppingCartIcon";
				data.button.label = "Complete Order";
				break;
			case "Upsell":
				data.title = "Upsell";
				data.icon = "ArrowUpNarrowWideIcon";
				data.button.label = `Upsell ${nodes.filter(n => n.type === "Upsell").length + 1}`;
				break;
			case "Downsell":
				data.title = "Downsell";
				data.icon = "ArrowDownNarrowWideIcon";
				data.button.label = "Get This Instead";
				break;
			case "ThankYou":
				data.title = "Thank You";
				data.icon = "SmileIcon";
				data.button.label = "Return to Home";
				break;
		}

		setNodes(prevNodes => [
			...prevNodes,
			{
				data,
				type,
				id: `node-${prevNodes.length + 1}`,
				position: {
					x: 100 + prevNodes.length * 20,
					y: 100 + prevNodes.length * 20,
				},
			},
		]);
	};
	return (
		<FlowchartContext.Provider
			value={{
				nodeTypes: NODE_TYPES,
				addNode,
				nodes,
				setNodes,
				edges,
				setEdges,
			}}
		>
			{children}
		</FlowchartContext.Provider>
	);
}
