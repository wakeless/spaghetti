import { T, TldrawUiSlider, useEditor } from 'tldraw'
import { GeneratorIcon } from '../../components/icons/GeneratorIcon'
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
 * The generator node produces stock at a configurable rate.
 * It has only an output port and generates stock each tick.
 */
export type GeneratorNode = T.TypeOf<typeof GeneratorNode>
export const GeneratorNode = T.object({
	type: T.literal('generator'),
	rate: T.number, // Amount of stock generated per tick
	stockType: T.string, // Type of stock to generate
	enabled: T.boolean, // Whether the generator is active
	label: T.optional(T.string), // Optional label for the generator
})

export class GeneratorNodeDefinition extends NodeDefinition<GeneratorNode> {
	static type = 'generator'
	static validator = GeneratorNode
	title = 'Generator'
	heading = 'Stock Generator'
	icon = <GeneratorIcon />

	getDefault(): GeneratorNode {
		return {
			type: 'generator',
			rate: 10, // Generate 10 units per tick by default
			stockType: 'default',
			enabled: true,
			label: 'Generator',
		}
	}

	getBodyHeightPx(_shape: NodeShape, _node: GeneratorNode) {
		// Height for rate slider, stock type input, enable toggle, and label
		return NODE_ROW_HEIGHT_PX * 4
	}

	getPorts(_shape: NodeShape, _node: GeneratorNode): Record<string, ShapePort> {
		return {
			// Only output port for generating stock flows
			output: {
				id: 'output',
				x: NODE_WIDTH_PX,
				y: NODE_HEADER_HEIGHT_PX / 2,
				terminal: 'start',
			},
		}
	}

	async execute(_shape: NodeShape, node: GeneratorNode): Promise<ExecutionResult> {
		// Generator produces its configured rate (will be used by simulation engine)
		const output = node.enabled ? node.rate : 0

		return {
			output: output,
		}
	}

	getOutputInfo(shape: NodeShape, node: GeneratorNode): InfoValues {
		const output = node.enabled ? node.rate : 0

		return {
			output: {
				value: output,
				isOutOfDate: shape.props.isOutOfDate,
			},
		}
	}

	Component = GeneratorNodeComponent
}

export function GeneratorNodeComponent({ shape, node }: NodeComponentProps<GeneratorNode>) {
	const editor = useEditor()

	const handleLabelChange = (newLabel: string) => {
		updateNode<GeneratorNode>(editor, shape, (node) => ({
			...node,
			label: newLabel
		}), false)
	}

	const handleRateChange = (newRate: number) => {
		updateNode<GeneratorNode>(editor, shape, (node) => ({
			...node,
			rate: newRate
		}), false)
	}

	const handleStockTypeChange = (newStockType: string) => {
		updateNode<GeneratorNode>(editor, shape, (node) => ({
			...node,
			stockType: newStockType
		}), false)
	}

	const handleEnabledToggle = () => {
		updateNode<GeneratorNode>(editor, shape, (node) => ({
			...node,
			enabled: !node.enabled
		}), false)
	}

	return (
		<div className="GeneratorNode">
			{/* Label input */}
			<NodeRow>
				<input
					type="text"
					value={node.label || 'Generator'}
					onChange={(e) => handleLabelChange(e.target.value)}
					onPointerDown={editor.markEventAsHandled}
					placeholder="Generator name"
					style={{ width: '100%', border: 'none', background: 'transparent' }}
				/>
			</NodeRow>

			{/* Stock type input */}
			<NodeRow>
				<label style={{ fontSize: '12px', marginRight: '8px' }}>Type:</label>
				<input
					type="text"
					value={node.stockType}
					onChange={(e) => handleStockTypeChange(e.target.value)}
					onPointerDown={editor.markEventAsHandled}
					placeholder="Stock type"
					style={{ flex: 1, border: 'none', background: 'transparent' }}
				/>
			</NodeRow>

			{/* Generation rate slider */}
			<NodeRow>
				<TldrawUiSlider
					steps={100}
					value={node.rate}
					label={`Rate: ${node.rate.toFixed(1)}/tick`}
					title={`Generation rate: ${node.rate.toFixed(1)} units per tick`}
					onValueChange={handleRateChange}
					onHistoryMark={() => {}}
				/>
			</NodeRow>

			{/* Enabled toggle */}
			<NodeRow>
				<label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
					<input
						type="checkbox"
						checked={node.enabled}
						onChange={handleEnabledToggle}
						onPointerDown={editor.markEventAsHandled}
					/>
					<span style={{ fontSize: '12px' }}>
						{node.enabled ? 'Enabled' : 'Disabled'}
					</span>
				</label>
			</NodeRow>
		</div>
	)
}