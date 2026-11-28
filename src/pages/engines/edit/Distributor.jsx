import styled from "styled-components";
import plus from "../../../images/plus.svg";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import VerticalNav from "../../../components/VerticalNav/VerticalNav";
import DB from "../../../database/db";
import EngineNavCategories from "../../../components/VerticalNav/EngineNavCategories";
import { GeneralDiv, LoadingScreen, Inputs, Input } from "./General";
import minus from "../../../images/minus.svg";

const Distributor = () => {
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
					<label htmlFor="rev-limit">Rev Limit:</label>
					<p id="rev-limit-unit">rpm</p>
					<input id="rev-limit" aria-describedby="rev-limit-unit"
						type="number"
						defaultValue={engine.distributor.rev_limit}
						required
						min="0"
						step="100"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "distributor.rev_limit", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<label htmlFor="limiter-duration">Limiter Duration:</label>
					<p id="limiter-duration-unit">?</p>
					<input id="limiter-duration" aria-describedby="limiter-duration-unit"
						type="number"
						defaultValue={engine.distributor.limiter_duration}
						required
						min="0"
						step="0.01"
						onChange={(e) => {
							DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "distributor.limiter_duration", value: e.target.value});
							setEngine(DB.GetEngine(id))
						}}
					/>
				</Input>
				<Input>
					<table border="1" aria-label="Firing order">
						<thead>
							Firing Order (starts from 0 ex. 0,1,2 instead of 1,2,3)
						</thead>
						<tbody>
							<tr>
								{engine.distributor.firing_order.map((timing, index) => {
									return (<td>
										<input aria-label={`Firing order position ${index + 1}`}
											type="number"
											defaultValue={timing}
											required
											min={0}
											step={1}
										 	onChange={(e) => {
												DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "distributor.firing_order[" + index + "]", value: e.target.value});
												setEngine(DB.GetEngine(id));
											}}/>
									</td>)
								})}
								<td>
									<button type="button" aria-label="Add firing order entry" onClick={() => {
										// let gears = transmission.gears;
										engine.distributor.firing_order.push(1);
										DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "distributor.firing_order", value: "[" + engine.distributor.firing_order + "]"});
										setEngine(DB.GetEngine(id));
									}}><img src={plus} alt=""></img></button>
								</td>
								<td>
									<button type="button" aria-label="Remove firing order entry" onClick={() => {
										// let gears = transmission.gears;
										engine.distributor.firing_order.pop();
										DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "distributor.firing_order", value: "[" + engine.distributor.firing_order + "]"});
										setEngine(DB.GetEngine(id));
									}}><img src={minus} alt=""></img></button>
								</td>
							</tr>
						</tbody>
					</table>
				</Input>
				<Input>
					<table border="1" aria-label="Timing curve">
						<thead>
							Timing Curve
						</thead>
						<tbody>
							{engine.distributor.timing_curve.map((value, index) => {
								return (<tr>
									<td>
										<input aria-label={`Timing curve point ${index + 1} rpm`}
											type="number"
											defaultValue={value[0]}
											required
											min={0}
											step={1000}
											onChange={(e) => {
												DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "head.intake_flow[" + index + "]", value: e.target.value});
												setEngine(DB.GetEngine(id));
											}}/>
									</td>
									<td>
										<input aria-label={`Timing curve point ${index + 1} timing`}
											type="number"
											defaultValue={value[1]}
											required
											min={0}
											step={1}
											onChange={(e) => {
												DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "head.intake_flow[" + index + "]", value: e.target.value});
												setEngine(DB.GetEngine(id));
											}}/>
									</td>
								</tr>)
							})}
							<tr>
								<td>
									<button type="button" aria-label="Add timing point" onClick={() => {
										let last = engine.distributor.timing_curve[engine.distributor.timing_curve.length-1];
										engine.distributor.timing_curve.push([last[0]+1000, last[1]]);
										DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "distributor.timing_curve", value: "[" + engine.distributor.timing_curve.map(a => { return "[" + a.join(",") + "]"; }).join(",") + "]"});
										setEngine(DB.GetEngine(id));
									}}><img src={plus} alt=""></img></button>
								</td>
								<td>
									<button type="button" aria-label="Remove timing point" onClick={() => {
										engine.distributor.timing_curve.pop();
										DB.Thing.ChangeParam({ type: "engine", name: engine.name, path: "distributor.timing_curve", value: "[" + engine.distributor.timing_curve.map(a => { return "[" + a.join(",") + "]"; }).join(",") + "]"});
										setEngine(DB.GetEngine(id));
									}}><img src={minus} alt=""></img></button>
								</td>
							</tr>
						</tbody>
					</table>
				</Input>
			</Inputs>
		</GeneralDiv>
	);
};

export default Distributor;
