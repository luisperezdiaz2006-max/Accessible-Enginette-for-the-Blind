import styled from "styled-components";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import VerticalNav from "../../../components/VerticalNav/VerticalNav";
import DB from "../../../database/db";
import EngineNavCategories from "../../../components/VerticalNav/EngineNavCategories";
import { GeneralDiv, LoadingScreen, Inputs, Input } from "./General";

const Intake = () => {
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
					<label htmlFor="plenum-volume">Plenum Volume:</label>
					<p id="plenum-volume-unit">L</p>
					<input id="plenum-volume" aria-describedby="plenum-volume-unit"
						type="number"
						defaultValue={engine.intake.plenum_volume}
						required
						min="0"
						step="0.1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "intake.plenum_volume", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="plenum-cross-section-area">Plenum Cross Section Area:</label>
					<p id="plenum-cross-section-area-unit">cm²</p>
					<input id="plenum-cross-section-area" aria-describedby="plenum-cross-section-area-unit"
						type="number"
						defaultValue={engine.intake.plenum_cross_section_area}
						required
						min="0"
						step="0.1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "intake.plenum_cross_section_area", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="flow-rate">Flow Rate:</label>
					<p id="flow-rate-unit">k_carb</p>
					<input id="flow-rate" aria-describedby="flow-rate-unit"
						type="number"
						defaultValue={engine.intake.intake_flow_rate}
						required
						min="0"
						step="100"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "intake.intake_flow_rate", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="runner-flow-rate">Runner Flow Rate:</label>
					<p id="runner-flow-rate-unit">k_carb</p>
					<input id="runner-flow-rate" aria-describedby="runner-flow-rate-unit"
						type="number"
						defaultValue={engine.intake.runner_flow_rate}
						required
						min="0"
						step="100"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "intake.runner_flow_rate", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="runner-length">Runner Length:</label>
					<p id="runner-length-unit">inch</p>
					<input id="runner-length" aria-describedby="runner-length-unit"
						type="number"
						defaultValue={engine.intake.runner_length}
						required
						min="0"
						step="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "intake.runner_length", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="idle-flow-rate">Idle Flow Rate:</label>
					<p id="idle-flow-rate-unit">k_carb</p>
					<input id="idle-flow-rate" aria-describedby="idle-flow-rate-unit"
						type="number"
						defaultValue={engine.intake.idle_flow_rate}
						required
						min="0"
						step="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "intake.idle_flow_rate", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="idle-throttle-plate-position">Idle Throttle Plate Position:</label>
					<p id="idle-throttle-plate-position-unit">%</p>
					<input id="idle-throttle-plate-position" aria-describedby="idle-throttle-plate-position-unit"
						type="number"
						defaultValue={engine.intake.idle_throttle_plate_position}
						required
						min="0"
						max="1"
						step="0.001"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "intake.idle_throttle_plate_position", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
			</Inputs>
		</GeneralDiv>
	);
};

export default Intake;
