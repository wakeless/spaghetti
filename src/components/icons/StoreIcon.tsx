export function StoreIcon() {
	return (
		<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
			{/* Container/bucket shape representing a store */}
			<path
				d="M3 5.5V13C3 13.55 3.45 14 4 14H12C12.55 14 13 13.55 13 13V5.5"
				stroke="#2E2E2E"
				strokeWidth="1.33333"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			{/* Top opening */}
			<path
				d="M2 5.5H14"
				stroke="#2E2E2E"
				strokeWidth="1.33333"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			{/* Stock level indicator */}
			<path
				d="M5 8H11"
				stroke="#2E2E2E"
				strokeWidth="1.33333"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M5 10H11"
				stroke="#2E2E2E"
				strokeWidth="1.33333"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
}