import { useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import DB from "../database/db";

const Page = (props) => {
	let { id } = useParams();
	const { pathname } = useLocation();

    useEffect(() => {
        let prepend = "";
        if(props.prependEngine) {
            prepend = DB.GetEngine(id).name;
        }
        else if(props.prependTransmission) {
            prepend = DB.GetTransmission(id).name;
        }
        else if(props.prependVehicle) {
            prepend = DB.GetVehicle(id).name;
        }
        document.title = "Enginette - " + prepend + props.title || "Enginette";
    }, [props.title, id]);

	// A route change gives a screen reader user no feedback unless
	// focus moves with it, so land on the new page's main heading
	// every time the route changes. Some pages first render a
	// "Loading..." heading and swap in the real one a moment later;
	// if that happens the focused heading disappears and focus falls
	// back to the document body, so retry briefly whenever focus is
	// nowhere. Focus the user has already placed somewhere themselves
	// is never taken away.
	useEffect(() => {
		const focusHeading = () => {
			const heading = document.querySelector(".routes h1");
			if (heading) {
				heading.setAttribute("tabindex", "-1");
				heading.focus({ preventScroll: true });
			}
		};
		focusHeading();
		const retries = [150, 500].map((delay) =>
			setTimeout(() => {
				if (document.activeElement === document.body) {
					focusHeading();
				}
			}, delay)
		);
		return () => retries.forEach(clearTimeout);
	}, [pathname]);

    return props.children;
};

export default Page;
