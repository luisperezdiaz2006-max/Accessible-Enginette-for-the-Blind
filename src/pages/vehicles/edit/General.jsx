import styled from "styled-components";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import VerticalNav from "../../../components/VerticalNav/VerticalNav";
import DB from "../../../database/db";
import VehicleNavCategories from "../../../components/VerticalNav/VehicleNavCategories";
import { GeneralDiv, LoadingScreen, Inputs, Input } from "../../engines/edit/General";

const General = () => {
	let { id } = useParams();

	const navigate = useNavigate();
	const [vehicle, setVehicle] = useState(null);

	useEffect(() => {
		setVehicle(DB.GetVehicle(id));
	}, []);

	if (vehicle === null) {
		return (
			<LoadingScreen>
				<h1>Loading...</h1>
				<p>Not Loading? <br/> Maybe the page encountered an error. Check the console for more details</p>
			</LoadingScreen>
		);
	} else if (vehicle === undefined) {
		navigate("/");
		return;
	}
	return (
		<GeneralDiv>
			<VerticalNav name={vehicle.name} categories={<VehicleNavCategories id={id} />} />
			<Inputs>
				<Input>
					<label htmlFor="nameInput">Name:</label>
					<input
						id="nameInput"
						type="text"
						defaultValue={vehicle.name}
						required
						/*onSubmit={(e) => {
							DB.Thing.ChangeParam({ type: "vehicle", name: vehicle.name, path: "name", value: e.target.value});
							setVehicle(DB.GetVehicle(id))
						}} */
					/>
					<button
						onClick={(e) => {
							let db = DB.GetDB();
							const newName = document.getElementById("nameInput").value;
							const newID = DB.ID(newName);
							db.vehicles[id].name = newName;
							db.vehicles[newID] = db.vehicles[id];
							db.vehicles[id] = undefined;
							DB.SetDB(db);
							window.location.pathname = "/vehicles/" + newID + "/edit/general";
						}}>
							Submit
					</button>
				</Input>
				<Input>
					<label htmlFor="mass">Mass:</label>
					<p id="mass-unit">kg</p>
					<input id="mass" aria-describedby="mass-unit"
						type="number"
						defaultValue={vehicle.mass}
						required
						min={0}
						step={1}
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "vehicle", name: vehicle.name, path: "mass", value: e.target.value});
							setVehicle(DB.GetVehicle(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="drag-coefficient">Drag Coefficient:</label>
					<input id="drag-coefficient"
						type="number"
						defaultValue={vehicle.drag_coefficient}
						required
						min={0}
						step={0.1}
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "vehicle", name: vehicle.name, path: "drag_coefficient", value: e.target.value});
							setVehicle(DB.GetVehicle(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="cross-sectional-area-separated-by-comma">Cross Sectional Area (separated by comma):</label>
					<p id="cross-sectional-area-separated-by-comma-unit">inch, inch</p>
					<input id="cross-sectional-area-separated-by-comma" aria-describedby="cross-sectional-area-separated-by-comma-unit"
						type="text"
						defaultValue={vehicle.cross_sectional_area}
						required
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "vehicle", name: vehicle.name, path: "cross_sectional_area", value: "[" + e.target.value + "]"});
							setVehicle(DB.GetVehicle(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="final-ratio">Final Ratio:</label>
					<input id="final-ratio"
						type="number"
						defaultValue={vehicle.diff_ratio}
						required
						min={0}
						step={1}
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "vehicle", name: vehicle.name, path: "diff_ratio", value: e.target.value});
							setVehicle(DB.GetVehicle(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="tire-radius">Tire Radius:</label>
					<p id="tire-radius-unit">inch</p>
					<input id="tire-radius" aria-describedby="tire-radius-unit"
						type="number"
						defaultValue={vehicle.tire_radius}
						required
						min={0}
						step={1}
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "vehicle", name: vehicle.name, path: "tire_radius", value: e.target.value});
							setVehicle(DB.GetVehicle(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="rolling-resistance">Rolling Resistance:</label>
					<p id="rolling-resistance-unit">N</p>
					<input id="rolling-resistance" aria-describedby="rolling-resistance-unit"
						type="number"
						defaultValue={vehicle.rolling_resistance}
						required
						min={0}
						step={1}
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "vehicle", name: vehicle.name, path: "rolling_resistance", value: e.target.value});
							setVehicle(DB.GetVehicle(id))
						}}
					/>
				</Input>
			</Inputs>
		</GeneralDiv>
	);
};

export default General;
