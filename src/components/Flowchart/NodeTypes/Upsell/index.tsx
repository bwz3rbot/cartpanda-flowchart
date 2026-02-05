import { type Node, type NodeProps, Handle, Position } from "@xyflow/react";
import type { NodeData } from "@/types/flowchart";
import BaseNode from "../BaseNode";

type UpsellNode = Node<NodeData, "Upsell">;

export default function UpsellNode({ data }: NodeProps<UpsellNode>) {
	return <BaseNode data={data} />;
}
