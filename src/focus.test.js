import { render, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Page from "./components/Page";
import DeleteThing from "./components/DeleteThing";
import NewThing from "./components/NewThing";

test("Page moves focus to the page heading on mount", () => {
	render(
		<MemoryRouter>
			<div className="routes">
				<Page title="Test">
					<h1>Some Page</h1>
				</Page>
			</div>
		</MemoryRouter>
	);
	expect(document.activeElement.tagName).toBe("H1");
	expect(document.activeElement.textContent).toBe("Some Page");
});

test("DeleteThing takes focus, closes on Escape, and restores focus", () => {
	const toggle = jest.fn();
	const setClicked = jest.fn();
	const view = render(
		<div>
			<button id="opener">Delete engine</button>
		</div>
	);
	document.getElementById("opener").focus();
	expect(document.activeElement.id).toBe("opener");

	const dialog = render(
		<DeleteThing
			type="engine"
			clicked="Test Engine"
			setClicked={setClicked}
			toggleIsDeleteActive={toggle}
		/>
	);
	const box = dialog.getByRole("alertdialog");
	expect(document.activeElement).toBe(box);

	fireEvent.keyDown(box, { key: "Escape" });
	expect(toggle).toHaveBeenCalled();

	dialog.unmount();
	expect(document.activeElement.id).toBe("opener");
	view.unmount();
});

test("NewThing focuses its name input on open and restores focus on close", () => {
	const view = render(
		<div>
			<button id="newbtn">New engine</button>
		</div>
	);
	document.getElementById("newbtn").focus();

	const form = render(
		<NewThing type="engine" close={() => {}} setThings={() => {}} />
	);
	expect(document.activeElement.id).toBe("name_input");

	form.unmount();
	expect(document.activeElement.id).toBe("newbtn");
	view.unmount();
});
