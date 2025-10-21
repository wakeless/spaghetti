import { T, useEditor } from 'tldraw'
import { StoreIcon } from '../../components/icons/StoreIcon'
import { NODE_HEADER_HEIGHT_PX, NODE_ROW_HEIGHT_PX, NODE_WIDTH_PX } from '../../constants'
import { ShapePort } from '../../ports/Port'
import { NodeShape } from '../NodeShapeUtil'
import {
	ExecutionResult,
	InfoValues,
	NodeComponentProps,
	NodeDefinition,
	NodeRow,
	updateNode,
} from './shared'

/**
 * The store node holds stock and can receive flows from other nodes.
 * It has input ports for receiving stock and shows current stock levels.
 */
export type StoreNode = T.TypeOf<typeof StoreNode>
export const StoreNode = T.object({
	type: T.literal('store'),
	stockLevels: T.dict(T.string, T.number), // stockType -> quantity
	capacity: T.optional(T.number), // optional maximum capacity
	label: T.optional(T.string), // optional label for the store
})

export class StoreNodeDefinition extends NodeDefinition<StoreNode> {
	static type = 'store'
	static validator = StoreNode
	title = 'Store'
	heading = 'Stock Store'
	icon = <StoreIcon />

	getDefault(): StoreNode {
		return {
			type: 'store',
			stockLevels: { 'default': 100 }, // Start with 100 units of default stock
			capacity: 1000,
			label: 'Store',
		}
	}

	getBodyHeightPx(_shape: NodeShape, node: StoreNode) {
		// Height depends on number of stock types + capacity info + label
		const stockTypes = Object.keys(node.stockLevels || {}).length
		return NODE_ROW_HEIGHT_PX * (stockTypes + 1) // +1 for capacity/label row
	}

	getPorts(_shape: NodeShape, _node: StoreNode): Record<string, ShapePort> {
		return {
			// Input port for receiving stock flows
			input: {
				id: 'input',
				x: 0,
				y: NODE_HEADER_HEIGHT_PX / 2,
				terminal: 'end',
			},
			// Output port for sending stock flows
			output: {
				id: 'output',
				x: NODE_WIDTH_PX,
				y: NODE_HEADER_HEIGHT_PX / 2,
				terminal: 'start',
			},
		}
	}

	async execute(_shape: NodeShape, node: StoreNode): Promise<ExecutionResult> {
		// For now, stores just pass through their total stock level
		const totalStock = Object.values(node.stockLevels || {}).reduce((sum: number, level: number) => sum + level, 0)

		return {
			output: totalStock,
		}
	}

	getOutputInfo(shape: NodeShape, node: StoreNode): InfoValues {
		const totalStock = Object.values(node.stockLevels || {}).reduce((sum: number, level: number) => sum + level, 0)

		return {
			output: {
				value: totalStock,
				isOutOfDate: shape.props.isOutOfDate,
			},
		}
	}

	Component = StoreNodeComponent
}

export function StoreNodeComponent({ shape, node }: NodeComponentProps<StoreNode>) {
	const editor = useEditor()

	const handleLabelChange = (newLabel: string) => {
		updateNode<StoreNode>(editor, shape, (node) => ({
			...node,
			label: newLabel
		}), false)
	}

	const totalStock = Object.values(node.stockLevels || {}).reduce((sum: number, level: number) => sum + level, 0)
	const capacityPercentage = node.capacity ? (totalStock / node.capacity) * 100 : 0

	return (
		<div className="StoreNode">
			{/* Label input */}
			<NodeRow>
				<input
					type="text"
					value={node.label || 'Store'}
					onChange={(e) => handleLabelChange(e.target.value)}
					onPointerDown={editor.markEventAsHandled}
					placeholder="Store name"
					style={{ width: '100%', border: 'none', background: 'transparent' }}
				/>
			</NodeRow>

			{/* Stock levels display */}
			{Object.entries(node.stockLevels || {}).map(([stockType, level]) => (
				<NodeRow key={stockType} className="StockLevel">
					<span className="stock-type">{stockType}:</span>
					<span className="stock-amount">{level.toFixed(1)}</span>
				</NodeRow>
			))}

			{/* Capacity indicator */}
			{node.capacity && (
				<NodeRow className="CapacityIndicator">
					<div className="capacity-bar">
						<div
							className="capacity-fill"
							style={{
								width: `${Math.min(capacityPercentage, 100)}%`,
								backgroundColor: capacityPercentage > 90 ? '#ff6b6b' : '#4ecdc4'
							}}
						/>
					</div>
					<span className="capacity-text">
						{totalStock.toFixed(1)}/{node.capacity}
					</span>
				</NodeRow>
			)}
		</div>
	)
}