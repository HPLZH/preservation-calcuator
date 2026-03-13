import React, { MouseEventHandler } from 'react';
import { D4 } from '../modules/calc';
import "../style/shape.css"

export default function DiceD4({ value, change }: {
    value: D4,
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
            <div className="triangle"
                onClick={handleLeftClick}
                onContextMenu={handleRightClick}>
                <span className="value-text">{value === 0 ? "" : value}</span>
            </div>
        </div>
    );
};
