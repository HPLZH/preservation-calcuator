import React, { StrictMode, useState } from "react";
import DiceGroup from "./DiceGroup";
import EnvSelect from "./EnvSelect"
import { Environment } from "../modules/calc";
import "../style/base.css"

export default function App() {
    const [env, setEnv] = useState(Environment.Default)

    return (
        <div className="container">
            <DiceGroup env={env}></DiceGroup>
            <EnvSelect env={env} setEnv={setEnv}></EnvSelect>
        </div>
    )
}

export function page() {
    return (
        <StrictMode>
            <App></App>
        </StrictMode>
    )
}