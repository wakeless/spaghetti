import { Dialog, VisuallyHidden } from 'radix-ui'
import { useCallback, useMemo, useState } from 'react'
import {
	TldrawUiButton,
	TldrawUiButtonLabel,
	TldrawUiMenuContextProvider,
	TLShapeId,
	useEditor,
	usePassThroughWheelEvents,
	useQuickReactor,
	useValue,
} from 'tldraw'
import { ConnectionShape, getConnectionTerminals } from '../connection/ConnectionShapeUtil'
import { FlowRule, FLOW_RULE_TEMPLATES } from '../nodes/types/shared'
import { EditorAtom } from '../utils'

export interface FlowRuleEditorState {
	connectionShapeId: TLShapeId
	flowRule: FlowRule
	onSave: (flowRule: FlowRule) => void
	onClose: () => void
}

export const flowRuleEditorState = new EditorAtom<FlowRuleEditorState | null>(
	'flow rule editor',
	() => null
)

// Flow rule editor dialog that appears when users click the + button on connections
export function FlowRuleEditor() {
	const editor = useEditor()
	const onClose = useCallback(() => {
		const state = flowRuleEditorState.get(editor)
		if (!state) return
		flowRuleEditorState.set(editor, null)
		state.onClose()
	}, [editor])

	return <FlowRuleEditorDialog onClose={onClose} />
}

// Dialog component that positions itself at the connection center
function FlowRuleEditorDialog({ onClose }: { onClose: () => void }) {
	const editor = useEditor()
	const state = useValue('flow rule editor state', () => flowRuleEditorState.get(editor), [editor])

	const [editedRule, setEditedRule] = useState<FlowRule | null>(null)
	const [container, setContainer] = useState<HTMLDivElement | null>(null)

	// Initialize edited rule when state changes
	useQuickReactor(
		'initialize edited rule',
		() => {
			const currentState = flowRuleEditorState.get(editor)
			if (currentState) {
				setEditedRule({ ...currentState.flowRule })
			}
		},
		[editor]
	)

	const shouldRender = !!state && !!editedRule

	// Pass-through wheel events when dialog is visible
	usePassThroughWheelEvents(useMemo(() => ({ current: container }), [container]))

	// Reactively update the dialog position when the connection or viewport changes
	useQuickReactor(
		'FlowRuleEditor',
		() => {
			const currentState = flowRuleEditorState.get(editor)
			if (!currentState) return

			if (!container) return

			const connection = editor.getShape(currentState.connectionShapeId)
			if (!connection || !editor.isShapeOfType<ConnectionShape>(connection, 'connection')) {
				onClose()
				return
			}

			// Get the connection terminals (these are in shape local space)
			const { start, end } = getConnectionTerminals(editor, connection)

			// Calculate center point in local space
			const localCenter = {
				x: (start.x + end.x) / 2,
				y: (start.y + end.y) / 2,
			}

			// Convert to page space using the shape's page transform
			const shapePageTransform = editor.getShapePageTransform(connection)
			const pageCenter = shapePageTransform.applyToPoint(localCenter)

			// Transform from page space to viewport space for positioning the dialog
			const viewportCenter = editor.pageToViewport(pageCenter)
			container.style.transform = `translate(${viewportCenter.x}px, ${viewportCenter.y}px) scale(${editor.getZoomLevel()})`
		},
		[editor, container]
	)

	const handleSave = useCallback(() => {
		if (state && editedRule) {
			state.onSave(editedRule)
			onClose()
		}
	}, [state, editedRule, onClose])

	const handleCancel = useCallback(() => {
		onClose()
	}, [onClose])

	const handleRuleTypeChange = useCallback((ruleId: string) => {
		const template = FLOW_RULE_TEMPLATES.find(t => t.id === ruleId)
		if (template && editedRule) {
			setEditedRule({
				...template,
				enabled: editedRule.enabled,
			})
		}
	}, [editedRule])

	const handleFormulaChange = useCallback((formula: string) => {
		if (editedRule) {
			setEditedRule({
				...editedRule,
				formula,
			})
		}
	}, [editedRule])

	if (!shouldRender) return null

	return (
		<Dialog.Root
			open={shouldRender}
			modal={false}
			onOpenChange={(isOpen) => {
				if (!isOpen) onClose()
			}}
		>
			<Dialog.Content
				ref={setContainer}
				className="FlowRuleEditor"
			>
				<div className="FlowRuleEditor-content">
					<VisuallyHidden.Root>
						<Dialog.Title>Edit Flow Rule</Dialog.Title>
					</VisuallyHidden.Root>

					<TldrawUiMenuContextProvider sourceId="dialog" type="menu">
						<div style={{ display: 'flex', flexDirection: 'column', gap: '8px', height: '100%' }}>
							{/* Rule Type Selector */}
							<div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
								<label>Rule Type:</label>
								<select
									value={editedRule.id}
									onChange={(e) => handleRuleTypeChange(e.target.value)}
								>
									{FLOW_RULE_TEMPLATES.map((template) => (
										<option key={template.id} value={template.id}>
											{template.name}
										</option>
									))}
								</select>
							</div>

							{/* Formula Input (for custom rules) */}
							{editedRule.id === 'custom' && (
								<div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
									<label>Formula:</label>
									<input
										type="text"
										value={editedRule.formula}
										onChange={(e) => handleFormulaChange(e.target.value)}
										placeholder="e.g., stock * 0.1 + 5"
									/>
								</div>
							)}

							{/* Action Buttons */}
							<div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
								<TldrawUiButton type="normal" onClick={handleSave}>
									<TldrawUiButtonLabel>Save</TldrawUiButtonLabel>
								</TldrawUiButton>
								<TldrawUiButton type="normal" onClick={handleCancel}>
									<TldrawUiButtonLabel>Cancel</TldrawUiButtonLabel>
								</TldrawUiButton>
							</div>
						</div>
					</TldrawUiMenuContextProvider>
				</div>
			</Dialog.Content>
		</Dialog.Root>
	)
}