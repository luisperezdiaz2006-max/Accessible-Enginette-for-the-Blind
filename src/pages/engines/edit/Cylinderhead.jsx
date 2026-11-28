import styled from "styled-components";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import VerticalNav from "../../../components/VerticalNav/VerticalNav";
import DB from "../../../database/db";
import EngineNavCategories from "../../../components/VerticalNav/EngineNavCategories";
import { GeneralDiv, LoadingScreen, Inputs, Input } from "./General";

const Cylinderhead = () => {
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
					<label htmlFor="chamber-volume">Chamber Volume:</label>
					<p id="chamber-volume-unit">cc</p>
					<input id="chamber-volume" aria-describedby="chamber-volume-unit"
						type="number"
						defaultValue={engine.head.chamber_volume}
						required
						min="0"
						step="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "head.chamber_volume", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="intake-runner-volume">Intake Runner Volume:</label>
					<p id="intake-runner-volume-unit">cc</p>
					<input id="intake-runner-volume" aria-describedby="intake-runner-volume-unit"
						type="number"
						defaultValue={engine.head.intake_runner_volume}
						required
						min="0"
						step="0.01"
						max="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "head.intake_runner_volume", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="intake-runner-cross-section">Intake Runner Cross Section:</label>
					<p id="intake-runner-cross-section-unit">cc, cc</p>
					<input id="intake-runner-cross-section" aria-describedby="intake-runner-cross-section-unit"
						type="text"
						defaultValue={engine.head.intake_runner_cross_section}
						required
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "head.intake_runner_cross_section", value: "[" + e.target.value + "]"});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="exhaust-runner-volume">Exhaust Runner Volume:</label>
					<p id="exhaust-runner-volume-unit">cc</p>
					<input id="exhaust-runner-volume" aria-describedby="exhaust-runner-volume-unit"
						type="number"
						defaultValue={engine.head.exhaust_runner_volume}
						required
						min="0"
						step="0.01"
						max="1"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "head.exhaust_runner_volume", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="exhaust-runner-cross-section">Exhaust Runner Cross Section:</label>
					<p id="exhaust-runner-cross-section-unit">cc, cc</p>
					<input id="exhaust-runner-cross-section" aria-describedby="exhaust-runner-cross-section-unit"
						type="text"
						defaultValue={engine.head.exhaust_runner_cross_section}
						required
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "head.exhaust_runner_cross_section", value: "[" + e.target.value + "]"});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<div style={{display: "flex", gap: "20px"}}>
					<Input>
						<table border="1" aria-label="Intake flow (cc)">
							<thead>
								Intake Flow (cc)
							</thead>
							<tbody>
								{engine.head.intake_flow.map((value, index) => {
									return (<tr>
										<td>
											<input aria-label={`Intake flow point ${index + 1}`}
												type="number"
												defaultValue={value}
												required
												min={0}
												step={0.01}
												onChange={(e) => {
													DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "head.intake_flow[" + index + "]", value: e.target.value});
													setEngine(DB.GetEngine(id));
												}}/>
										</td>
									</tr>)
								})}
							</tbody>
						</table>
					</Input>
					<Input>
						<table border="1" aria-label="Exhaust flow (cc)">
							<thead>
								Exhaust Flow (cc)
							</thead>
							<tbody>
								{engine.head.exhaust_flow.map((value, index) => {
									return (<tr>
										<td>
											<input aria-label={`Exhaust flow point ${index + 1}`}
												type="number"
												defaultValue={value}
												required
												min={0}
												step={1}
												onChange={(e) => {
													DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "head.exhaust_flow[" + index + "]", value: e.target.value});
													setEngine(DB.GetEngine(id));
												}}/>
										</td>
									</tr>)
								})}
							</tbody>
						</table>
					</Input>
				</div>
			</Inputs>
		</GeneralDiv>
	);
};

export default Cylinderhead;
