"use client";
import FlowchartCanvas from "@/components/Flowchart/Canvas";
import NodePallete from "@/components/Flowchart/Pallete";
import ExportDataButton from "@/components/ExportDataButton";
import { DndContext } from "@dnd-kit/core";
import { useFlowchartContext } from "@/context/FlowchartContext";

export default function Home() {
	const { addNode } = useFlowchartContext();
	return (
		<DndContext
			onDragEnd={event => {
				const { type } = event.active.data.current!;
				addNode(type);
			}}
		>
			<div className="border h-screen w-screen relative">
				<div className="absolute bottom-4 left-4 z-10 border w-48">
					<NodePallete />
				</div>
				<div className="absolute bottom-4 right-4 z-10">
					<ExportDataButton />
				</div>
				<FlowchartCanvas />
			</div>
		</DndContext>
	);
}
