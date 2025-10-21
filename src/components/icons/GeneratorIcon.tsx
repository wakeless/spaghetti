export function GeneratorIcon() {
	return (
		<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
			{/* Source/generator symbol - like a spring or source */}
			<circle
				cx="8"
				cy="8"
				r="5"
				stroke="#2E2E2E"
				strokeWidth="1.33333"
				fill="none"
			/>
			{/* Plus symbol in center indicating generation */}
			<path
				d="M8 5V11"
				stroke="#2E2E2E"
				strokeWidth="1.33333"
				strokeLinecap="round"
			/>
			<path
				d="M5 8H11"
				stroke="#2E2E2E"
				strokeWidth="1.33333"
				strokeLinecap="round"
			/>
			{/* Output arrows */}
			<path
				d="M13 8L15 8"
				stroke="#2E2E2E"
				strokeWidth="1.33333"
				strokeLinecap="round"
			/>
			<path
				d="M14 7L15 8L14 9"
				stroke="#2E2E2E"
				strokeWidth="1.33333"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
}