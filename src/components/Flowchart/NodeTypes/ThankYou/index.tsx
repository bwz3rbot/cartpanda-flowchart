import { type Node, type NodeProps, Handle, Position } from "@xyflow/react";
import type { NodeData } from "@/types/flowchart";
import BaseNode from "../BaseNode";

type ThankYouNode = Node<NodeData, "ThankYou">;

export default function ThankYouNode({ data }: NodeProps<ThankYouNode>) {
	return <BaseNode data={data} sourceConnectable={false} />;
}
