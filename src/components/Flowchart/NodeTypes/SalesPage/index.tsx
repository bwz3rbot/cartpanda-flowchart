import { type Node, type NodeProps, Handle, Position } from "@xyflow/react";
import type { NodeData } from "@/types/flowchart";
import BaseNode from "../BaseNode";

type SalesPageNode = Node<NodeData, "SalesPage">;

export default function SalesPageNode({ data }: NodeProps<SalesPageNode>) {
	return <BaseNode data={data} />;
}
