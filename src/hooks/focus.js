import { useEffect, useRef } from "react";

// Remembers the element that had focus when the component mounts and
// restores focus to it when the component unmounts. If that element no
// longer exists by then (for example the list row it belonged to was
// just deleted), focus falls back to the element matching
// fallbackSelector, when one is given.
export function useRestoreFocus(fallbackSelector) {
	const saved = useRef(null);

	useEffect(() => {
		saved.current = document.activeElement;
		return () => {
			const el = saved.current;
			if (
				el &&
				el !== document.body &&
				document.contains(el) &&
				typeof el.focus === "function"
			) {
				el.focus();
				return;
			}
			if (fallbackSelector) {
				const fallback = document.querySelector(fallbackSelector);
				if (fallback) {
					fallback.setAttribute("tabindex", "-1");
					fallback.focus();
				}
			}
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
}
