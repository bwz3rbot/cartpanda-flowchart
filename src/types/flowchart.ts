export type NodeData = {
	title: string;
	icon: string;
	button: {
		label: string;
	};
};

export type NodeType =
	| "SalesPage"
	| "OrderPage"
	| "Upsell"
	| "Downsell"
	| "ThankYou";

export const NODE_TYPES: NodeType[] = [
	"SalesPage",
	"OrderPage",
	"Upsell",
	"Downsell",
	"ThankYou",
];
