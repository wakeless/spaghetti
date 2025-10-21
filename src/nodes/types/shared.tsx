import classNames from 'classnames'
import { Editor } from 'tldraw'
import { NODE_HEADER_HEIGHT_PX, NODE_WIDTH_PX } from '../../constants'
import { ShapePort } from '../../ports/Port'
import { NodeShape } from '../NodeShapeUtil'

// Import the base node definition types from separate file to avoid circular dependencies
export {
	NodeDefinition,
	STOP_EXECUTION,
} from './NodeDefinition'
export type {
	NodeDefinitionConstructor,
	NodeComponentProps,
	InfoValues,
	ExecutionResult,
	InputValues,
	WorkflowValue,
} from './NodeDefinition'
import type { InfoValues } from './NodeDefinition'
import { STOP_EXECUTION } from './NodeDefinition'

// Re-export NodeInputRow from separate file to avoid circular dependencies
export { NodeInputRow } from './NodeInputRow'

// Stock-related types for systems modeling
export interface Stock {
	type: string
	quantity: number
}

export interface StockLevel {
	[stockType: string]: number
}

export interface FlowRule {
	id: string
	name: string
	formula: string // e.g., "stock * 0.05", "10", "stock * rate"
	description?: string
	enabled: boolean
}

// Predefined flow rule templates
export const FLOW_RULE_TEMPLATES: FlowRule[] = [
	{
		id: 'fixed',
		name: 'Fixed Rate',
		formula: '10',
		description: 'Transfer a fixed amount per tick',
		enabled: true,
	},
	{
		id: 'percentage',
		name: 'Percentage',
		formula: 'stock * 0.05',
		description: 'Transfer 5% of source stock',
		enabled: true,
	},
	{
		id: 'growth',
		name: 'Growth Rate',
		formula: 'stock * 1.05',
		description: 'Multiply stock by 1.05 (5% growth)',
		enabled: true,
	},
	{
		id: 'custom',
		name: 'Custom',
		formula: '',
		description: 'Custom formula',
		enabled: true,
	},
]

// Systems modeling value types
export type SystemValue = StockLevel | Stock | number

// Utility function for async delays (replacement for tldraw sleep)
export function sleep(ms: number): Promise<void> {
	return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * The standard output port for a node, appearing in the node header.
 */
export const outputPort: ShapePort = {
	id: 'output',
	x: NODE_WIDTH_PX,
	y: NODE_HEADER_HEIGHT_PX / 2,
	terminal: 'start',
}

/**
 * Update the `node` prop within a node shape.
 */
export function updateNode<T extends { type: string }>(
	editor: Editor,
	shape: NodeShape,
	update: (node: T) => T,
	isOutOfDate: boolean = true
) {
	editor.updateShape<NodeShape>({
		id: shape.id,
		type: shape.type,
		props: { node: update(shape.props.node as unknown as T) as any, isOutOfDate },
	})
}

/**
 * A row in a node. This component just applies some styling.
 */
export function NodeRow({
	children,
	className,
	...props
}: {
	children: React.ReactNode
	className?: string
} & React.HTMLAttributes<HTMLDivElement>) {
	return (
		<div {...props} className={classNames('NodeRow', className)}>
			{children}
		</div>
	)
}


/**
 * Format a number to display with up to 5 significant figures, using suffixes for large numbers.
 */
function formatNumber(value: number): string {
	// Handle special cases
	if (value === 0) return '0'
	if (!isFinite(value)) return value.toString()

	const absValue = Math.abs(value)
	const sign = value < 0 ? '-' : ''

	// For very large numbers, use suffixes
	if (absValue >= 1_000_000_000) {
		return sign + (absValue / 1_000_000_000).toPrecision(3) + 'B'
	}
	if (absValue >= 1_000_000) {
		return sign + (absValue / 1_000_000).toPrecision(3) + 'M'
	}
	if (absValue >= 1_000) {
		return sign + (absValue / 1_000).toPrecision(3) + 'k'
	}

	// For smaller numbers, use up to 5 significant figures
	if (absValue >= 1) {
		// For numbers >= 1, limit to 5 significant figures
		return sign + absValue.toPrecision(5).replace(/\.?0+$/, '')
	} else if (absValue >= 0.001) {
		// For numbers between 0.001 and 1, show up to 5 significant figures
		return sign + absValue.toPrecision(3)
	} else {
		// For very small numbers, use scientific notation
		return value.toExponential(2)
	}
}

/**
 * A value within a node. If the value is STOP_EXECUTION, a placeholder is shown instead.
 */
export function NodeValue({ value }: { value: number | STOP_EXECUTION }) {
	if (value === STOP_EXECUTION) {
		return <div className="NodeValue_placeholder" />
	}

	return formatNumber(value)
}

export function areAnyInputsOutOfDate(inputs: InfoValues): boolean {
	return Object.values(inputs).some((input) => input.isOutOfDate)
}
