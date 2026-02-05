"use client";
import {
	ReactFlow,
	applyNodeChanges,
	applyEdgeChanges,
	addEdge,
	Controls,
	Background,
	type Node,
	type Edge,
	type Connection,
	type EdgeChange,
	type NodeChange,
} from "@xyflow/react";
import "@xyflow/react/dist/base.css";
import "@xyflow/react/dist/style.css";
import { useCallback } from "react";
import { useFlowchartContext } from "@/context/FlowchartContext";

import DownsellNode from "@/components/Flowchart/NodeTypes/Downsell";
import UpsellNode from "@/components/Flowchart/NodeTypes/Upsell";
import OrderPageNode from "@/components/Flowchart/NodeTypes/OrderPage";
import SalesPageNode from "@/components/Flowchart/NodeTypes/SalesPage";
import ThankYouNode from "@/components/Flowchart/NodeTypes/ThankYou";
import { toast } from "sonner";
import { useDroppable } from "@dnd-kit/core";

export default function FlowchartCanvas() {
	const { nodes, edges, setNodes, setEdges } = useFlowchartContext();
	const { setNodeRef } = useDroppable({
		id: "flowchart-canvas",
	});

	const onNodesChange = useCallback(
		(changes: NodeChange[]) => {
			setNodes(nodesSnapshot => applyNodeChanges(changes, nodesSnapshot));
		},
		[setNodes],
	);
	const onEdgesChange = useCallback(
		(changes: EdgeChange[]) =>
			setEdges(edgesSnapshot => applyEdgeChanges(changes, edgesSnapshot)),
		[setEdges],
	);
	const onConnect = useCallback(
		(params: Connection | Edge) => {
			const sourceNode = nodes.find(node => node.id === params.source)!;

			if (sourceNode.type === "SalesPage") {
				const existingEdges = edges.filter(
					edge => edge.source === sourceNode.id,
				);
				if (existingEdges.length) {
					toast.error("Sales Page can only have one outgoing edge.");
					return;
				}
			}

			return setEdges(edgesSnapshot => addEdge(params, edgesSnapshot));
		},
		[setEdges, nodes, edges],
	);

	return (
		<ReactFlow
			ref={setNodeRef}
			className="w-full h-full"
			colorMode="dark"
			nodes={nodes}
			edges={edges}
			onNodesChange={onNodesChange}
			onEdgesChange={onEdgesChange}
			onConnect={onConnect}
			nodeTypes={{
				SalesPage: SalesPageNode,
				OrderPage: OrderPageNode,
				Upsell: UpsellNode,
				Downsell: DownsellNode,

				ThankYou: ThankYouNode,
			}}
		>
			<Controls />
			<Background />
		</ReactFlow>
	);
}
