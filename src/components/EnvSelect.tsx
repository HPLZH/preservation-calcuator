import React from "react";
import { Environment } from "../modules/calc";

export default function EnvSelect({ env, setEnv }:
    {
        env: Environment, setEnv: undefined | ((env: Environment) => void)
    }) {
    return (
        <div className="content">
            <p><label><input type="radio" onChange={() => { if (setEnv) setEnv(Environment.Default) }} checked={env === Environment.Default} value={Environment.Default} required></input>无天气影响</label></p>
            <p><label><input type="radio" onChange={() => { if (setEnv) setEnv(Environment.NoMax) }} checked={env === Environment.NoMax} value={Environment.NoMax}></input>不会投出最大值</label></p>
            <p><label><input type="radio" onChange={() => { if (setEnv) setEnv(Environment.NoMin) }} checked={env === Environment.NoMin} value={Environment.NoMin}></input>不会投出最小值</label></p>
        </div>
    )
}