import React from "react";

const ChartCard = ({ title, children, emptyMessage }) => {
    return (
        <div className="card shadow border-0 h-100">
            <div className="card-body">
                <h5 className="card-title text-center mb-3">{ title }</h5>
                { children || <div className="text-center text-muted">{ emptyMessage }</div> }
            </div>
        </div>
    );
};

export default ChartCard;
