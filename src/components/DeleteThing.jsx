import { useEffect, useRef } from "react";
import styled from "styled-components";
import plus from "../images/plus.svg";
import DB from "../database/db";
import { useRestoreFocus } from "../hooks/focus";

const DeleteDiv = styled.div`
	width: 100%;
	height: 100%;
	border-radius: 20px;
	display: flex;
	justify-content: center;
	align-items: center;
	backdrop-filter: blur(5px);
	position: absolute;
	top: 0;
	left: 0;
	background-color: rgba(230, 230, 230, 0.2);
	padding: 60px;

	animation-name: fade;
	animation-duration: 250ms;
	animation-iteration-count: 1;

	@keyframes fade {
		from { backdrop-filter: blur(0px) }
		to { backdrop-filter: blur(5px) }
	}
`;

const DeleteConfirmation = styled.div`
	box-shadow: 0px 4px 29px rgba(100, 100, 111, 0.2);
	background-color: #303237;
	border-radius: 20px;
	padding: 15px 20px;
	width: 100%;
	> p {
		font-size: 20px;
		font-weight: bold;
		color: #BEC2C8;
		width: 100%;
		margin-bottom: 20px;
	}
	> button {
		cursor: pointer;
		outline: none;
		border: none;
		width: 100%;
		padding: 5px 0;
		background-color: #e9515b;
		color: #BEC2C8;
		font-size: 16px;
		font-weight: bold;
		text-align: center;
		border-radius: 2em;
	}
`;

const Top = styled.div`
	display: flex;
	justify-content: space-between;
	align-items: center;
	width: 100%;
	margin-bottom: 15px;
	> h3 {
		font-size: 32px;
		font-weight: bold;
		color: #BEC2C8;
	}
	> button {
		background: none;
		border: none;
		padding: 0;
		cursor: pointer;
		display: flex;
	}
	> button > img {
		width: 30px;
		height: 30px;
		transform: rotate(45deg);
	}
`;

const DeleteThing = ({
	type,
	clicked,
	setClicked,
	toggleIsDeleteActive,
}) => {
	const dialogRef = useRef(null);

	// When this dialog closes, focus goes back to the Delete button
	// that opened it — or, if the thing was deleted and that button
	// is gone with its row, to the list's heading.
	useRestoreFocus("#things-heading");

	// A confirmation that appears on screen has to appear to the
	// keyboard and the screen reader too: move focus into it.
	useEffect(() => {
		if (dialogRef.current) {
			dialogRef.current.focus();
		}
	}, []);

	const handleCloseClick = () => {
		setClicked(null);
		toggleIsDeleteActive();
	};
	const handleDeleteClick = async () => {
		console.log(clicked);
		DB.Thing.Delete({type, name: clicked});
		handleCloseClick();
	};

	// Escape cancels, and Tab stays inside the dialog while it is
	// open instead of wandering into the page behind it.
	const handleKeyDown = (e) => {
		if (e.key === "Escape") {
			e.stopPropagation();
			handleCloseClick();
			return;
		}
		if (e.key !== "Tab" || !dialogRef.current) {
			return;
		}
		const focusable = dialogRef.current.querySelectorAll(
			"button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
		);
		if (focusable.length === 0) {
			return;
		}
		const first = focusable[0];
		const last = focusable[focusable.length - 1];
		if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && document.activeElement === last) {
			e.preventDefault();
			first.focus();
		}
	};

	return (
		<DeleteDiv onKeyDown={handleKeyDown}>
			<DeleteConfirmation
				ref={dialogRef}
				tabIndex={-1}
				role="alertdialog"
				aria-modal="true"
				aria-labelledby="delete-thing-title"
				aria-describedby="delete-thing-description"
			>
				<Top>
					<h3 id="delete-thing-title">{clicked}</h3>
					<button type="button" onClick={handleCloseClick} aria-label="Cancel">
						<img src={plus} alt="" />
					</button>
				</Top>
				<p id="delete-thing-description">Are you sure you want to delete this engine?</p>
				<button onClick={handleDeleteClick}>Delete</button>
			</DeleteConfirmation>
		</DeleteDiv>
	);
};

export default DeleteThing;
export { Top, DeleteConfirmation, DeleteDiv };
