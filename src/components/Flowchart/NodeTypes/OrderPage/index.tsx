import { type Node, type NodeProps, Handle, Position } from "@xyflow/react";
import type { NodeData } from "@/types/flowchart";
import BaseNode from "../BaseNode";

type OrderPageNode = Node<NodeData, "OrderPage">;

export default function OrderPageNode({ data }: NodeProps<OrderPageNode>) {
	return <BaseNode data={data} />;
}
