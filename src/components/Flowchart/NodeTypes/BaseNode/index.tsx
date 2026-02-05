import { Handle, Position } from "@xyflow/react";
import type { NodeData } from "@/types/flowchart";
import * as Icons from "lucide-react";

const Icon = ({ name }: { name: string }) => {
	const IconComponent = (Icons as any)[name];
	return IconComponent ? (
		<IconComponent className="w-4 h-4 text-white" />
	) : null;
};
export default function DownsellNode({
	data,
	sourceConnectable = true,
}: {
	data: NodeData;
	sourceConnectable?: boolean;
}) {
	return (
		<div className="w-42 h-42 p-6 border rounded-md">
			<Handle
				type="source"
				position={Position.Top}
				isConnectable={!!sourceConnectable}
			/>
			<Handle type="target" position={Position.Bottom} />

			<div className="flex flex-col items-center gap-2 px-3">
				<div className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10">
					<Icon name={data.icon as string} />
				</div>
				<h3 className="text-sm font-medium text-white text-center">
					{data.title}
				</h3>
				<button className="mt-2 px-3.5 py-1.5 bg-white/10 rounded-md text-xs font-medium text-white hover:bg-white/20">
					{data.button.label}
				</button>
			</div>
		</div>
	);
}
