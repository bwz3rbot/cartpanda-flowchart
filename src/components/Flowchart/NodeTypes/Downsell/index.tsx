import { type Node, type NodeProps, Handle, Position } from "@xyflow/react";
import type { NodeData } from "@/types/flowchart";
import BaseNode from "../BaseNode";

type DownsellNode = Node<NodeData, "Downsell">;

export default function DownsellNode({ data }: NodeProps<DownsellNode>) {
	return <BaseNode data={data} />;
}
