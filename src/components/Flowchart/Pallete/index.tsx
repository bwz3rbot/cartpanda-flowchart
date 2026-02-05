"use client";
import { useFlowchartContext } from "@/context/FlowchartContext";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { NodeData, NODE_TYPES, NodeType } from "@/types/flowchart";

const PalleteItem = ({ type }: { type: NodeType }) => {
	const { addNode, nodeTypes } = useFlowchartContext();
	const { attributes, listeners, setNodeRef, transform } = useDraggable({
		id: `pallete-item-${type}`,
		data: {
			type,
		},
	});
	const style = {
		transform: CSS.Translate.toString(transform),
	};
	return (
		<div
			ref={setNodeRef}
			style={style}
			{...listeners}
			{...attributes}
			className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded cursor-pointer"
			onClick={() => addNode(type)}
		>
			Add {type} Node
		</div>
	);
};

export default function NodePallete() {
	return (
		<div className="w-full">
			<ul>
				{NODE_TYPES.map(type => (
					<li key={type} className="mb-2">
						<PalleteItem type={type} />
					</li>
				))}
			</ul>
		</div>
	);
}
