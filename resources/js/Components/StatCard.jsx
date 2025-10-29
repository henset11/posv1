import React from "react";

const StatCard = ({ color, icon, title, value }) => {
    return (
        <div className="col-6 col-md-4 col-lg-4 mb-3">
            <div
                className="card text-white text-center shadow h-100 p-4 d-flex flex-column justify-content-between"
                style={ { backgroundColor: color } }
            >
                <div
                    className="mb-3 mx-auto bg-warning rounded-circle d-flex align-items-center justify-content-center"
                    style={ { width: 60, height: 60 } }
                >
                    <i className={ icon } style={ { fontSize: 24 } } />
                </div>
                <h5 className="fs-6 text-uppercase mb-1">{ title }</h5>
                <p className="fs-4 fw-bold">{ value }</p>
            </div>
        </div>
    );
};

export default StatCard;
