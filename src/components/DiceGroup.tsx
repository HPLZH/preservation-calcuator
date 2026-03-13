import React, { useState } from "react";
import { asD4, asD6, best, Dices, Environment, p, set0 } from "../modules/calc";
import DiceD4 from "./DiceD4";
import DiceD6 from "./DiceD6";
import "../style/main.css"

export default function DiceGroup({ env }: { env: Environment }) {
    const [d0, setDice0] = useState(1);
    const [d1, setDice1] = useState(1);
    const [d2, setDice2] = useState(1);
    const [d3, setDice3] = useState(1);

    const ch0 = (r: boolean) => setDice0((d0 + 5 + (r ? -1 : 1)) % 5);
    const ch1 = (r: boolean) => setDice1((d1 + 5 + (r ? -1 : 1)) % 5);
    const ch2 = (r: boolean) => setDice2((d2 + 5 + (r ? -1 : 1)) % 5);
    const ch3 = (r: boolean) => setDice3((d3 + 7 + (r ? -1 : 1)) % 7);

    const dices: Dices = [asD4(d0), asD4(d1), asD4(d2), asD6(d3)]
    const sel = best(dices, env)

    return (
        <table>
            <caption>
                成功率：{p(set0(dices, sel), env).toFixed(4)}
            </caption>
            <tbody>
                <tr>
                    <td><DiceD4 value={asD4(d0)} change={ch0}></DiceD4></td>
                    <td><DiceD4 value={asD4(d1)} change={ch1}></DiceD4></td>
                    <td><DiceD4 value={asD4(d2)} change={ch2}></DiceD4></td>
                    <td><DiceD6 value={asD6(d3)} change={ch3}></DiceD6></td>
                </tr>
                <tr>
                    {
                        sel.map(s => (
                            <td>{s ? "重投" : "-"}</td>
                        ))
                    }
                </tr>
            </tbody>
        </table>
    )
}