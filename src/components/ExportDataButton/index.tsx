"use client";
import { useFlowchartContext } from "@/context/FlowchartContext";
import { DownloadIcon } from "lucide-react";
export default function ExportDataButton() {
	const { nodes, edges } = useFlowchartContext();
	return (
		<button
			className="border w-fit px-2 py-1 rounded-md cursor-pointer bg-white/10 hover:bg-white/20 text-white flex items-center"
			onClick={() => {
				const dataStr =
					"data:text/json;charset=utf-8," +
					encodeURIComponent(JSON.stringify({ nodes, edges }));
				const downloadAnchorNode = document.createElement("a");
				downloadAnchorNode.setAttribute("href", dataStr);
				downloadAnchorNode.setAttribute(
					"download",
					"flowchart_data.json",
				);
				document.body.appendChild(downloadAnchorNode); // required for firefox
				downloadAnchorNode.click();
				downloadAnchorNode.remove();
			}}
		>
			<DownloadIcon className="inline-block w-4 h-4 mr-2" />
			Export Data
		</button>
	);
}
