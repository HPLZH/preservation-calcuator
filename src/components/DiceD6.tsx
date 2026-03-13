import React, { MouseEventHandler } from 'react';
import { D6 } from '../modules/calc';
import "../style/shape.css"

export default function DiceD6({ value, change }: {
    value: D6,
    change: undefined | ((rev: boolean) => void)
}) {
    const handleLeftClick: MouseEventHandler = (e) => {
        e.preventDefault();
        if (change) change(false);
    };

    const handleRightClick: MouseEventHandler = (e) => {
        e.preventDefault();
        if (change) change(true);
    };

    return (
        <div className="shape-container">
            <div className="square"
                onClick={handleLeftClick}
                onContextMenu={handleRightClick}>
                <span className="value-text">{value == 0 ? "" : value}</span>
            </div>
        </div>
    );
};
