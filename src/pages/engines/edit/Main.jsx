import styled from "styled-components";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import VerticalNav from "../../../components/VerticalNav/VerticalNav";
import DB from "../../../database/db";
import EngineNavCategories from "../../../components/VerticalNav/EngineNavCategories";
import { GeneralDiv, LoadingScreen, Inputs, Input } from "./General";

const Main = () => {
	let { id } = useParams();

	const navigate = useNavigate();
	const [engine, setEngine] = useState(null);

	useEffect(() => {
		setEngine(DB.GetEngine(id));
	}, []);

	if (engine === null) {
		return (
			<LoadingScreen>
				<h1>Loading...</h1>
				<p>Not Loading? <br/> Maybe the page encountered an error. Check the console for more details</p>
			</LoadingScreen>
		);
	} else if (engine === undefined) {
		navigate("/");
		return;
	}
	return (
		<GeneralDiv>
			{/* <Header name={engine.name} categories={<EngineHeaderCategories id={id} />} /> */}
			<VerticalNav name={engine.name} categories={<EngineNavCategories id={id} />} />
			<Inputs>
				<Input>
					<label htmlFor="stroke">Stroke:</label>
					<p id="stroke-unit">mm</p>
					<input id="stroke" aria-describedby="stroke-unit"
						type="number"
						defaultValue={engine.main.stroke}
						required
						min="0"
						step="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "main.stroke", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="bore">Bore:</label>
					<p id="bore-unit">mm</p>
					<input id="bore" aria-describedby="bore-unit"
						type="number"
						defaultValue={engine.main.bore}
						required
						min="0"
						step="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "main.bore", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="rod-length">Rod Length:</label>
					<p id="rod-length-unit">mm</p>
					<input id="rod-length" aria-describedby="rod-length-unit"
						type="number"
						defaultValue={engine.main.rod_length}
						required
						min="0"
						step="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "main.rod_length", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="rod-mass">Rod Mass:</label>
					<p id="rod-mass-unit">g</p>
					<input id="rod-mass" aria-describedby="rod-mass-unit"
						type="number"
						defaultValue={engine.main.rod_mass}
						required
						min="0"
						step="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "main.rod_mass", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="compression-height">Compression Height:</label>
					<p id="compression-height-unit">mm</p>
					<input id="compression-height" aria-describedby="compression-height-unit"
						type="number"
						defaultValue={engine.main.compression_height}
						required
						min="0"
						step="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "main.compression_height", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="crank-mass">Crank Mass:</label>
					<p id="crank-mass-unit">kg</p>
					<input id="crank-mass" aria-describedby="crank-mass-unit"
						type="number"
						defaultValue={engine.main.crank_mass}
						required
						min="0"
						step="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "main.crank_mass", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="flywheel-mass">Flywheel Mass:</label>
					<p id="flywheel-mass-unit">kg</p>
					<input id="flywheel-mass" aria-describedby="flywheel-mass-unit"
						type="number"
						defaultValue={engine.main.flywheel_mass}
						required
						min="0"
						step="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "main.flywheel_mass", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="flywheel-radius">Flywheel Radius:</label>
					<p id="flywheel-radius-unit">mm</p>
					<input id="flywheel-radius" aria-describedby="flywheel-radius-unit"
						type="number"
						defaultValue={engine.main.flywheel_radius}
						required
						min="0"
						step="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "main.flywheel_radius", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="piston-mass">Piston Mass:</label>
					<p id="piston-mass-unit">g</p>
					<input id="piston-mass" aria-describedby="piston-mass-unit"
						type="number"
						defaultValue={engine.main.piston_mass}
						required
						min="0"
						step="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "main.piston_mass", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="piston-blowby">Piston Blowby:</label>
					<p id="piston-blowby-unit">k_28inH2O</p>
					<input id="piston-blowby" aria-describedby="piston-blowby-unit"
						type="number"
						defaultValue={engine.main.piston_blowby}
						required
						min="0"
						step="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "main.piston_blowby", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
			</Inputs>
		</GeneralDiv>
	);
};

export default Main;
